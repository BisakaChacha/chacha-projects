// Build a repeatable WordPress catalog from the Phase Two editorial data.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = path.resolve(process.argv[2] || '..');
const applyAudienceRevision = require('./audience-edits.cjs');
const seed = path.join(__dirname, 'chacha-core', 'seed');
const media = path.join(seed, 'media');
const read = file => fs.readFileSync(path.join(source, file), 'utf8');
const files = [...read('index.html').matchAll(/<script src="([^"]+)"/g)].map(([, name]) => name);
const context = vm.createContext({});
for (const name of files) {
  const script = read(name);
  vm.runInContext(name === 'editorial.js' ? script.slice(0, script.indexOf('const app =')) : script, context);
}
const data = vm.runInContext('({ formats, episodes, allWorlds, perspectives, library, journalArticles, workbooks, visitorJourneys, editorialSources, podcastEpisodes, resourceRewrites, worksheetPlans, sources })', context);
fs.mkdirSync(media, { recursive: true });
const esc = text => String(text).replace(/[&<>"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[char]));
const paragraph = text => '<!-- wp:paragraph -->\n<p>' + esc(text) + '</p>\n<!-- /wp:paragraph -->';
const heading = (text, level = 2) => '<!-- wp:heading'+(level===2?'':' {"level":'+level+'}')+' -->\n<h'+level+' class="wp-block-heading">'+esc(text)+'</h'+level+'>\n<!-- /wp:heading -->';
const custom = html => '<!-- wp:html -->\n'+html+'\n<!-- /wp:html -->';
const paragraphs = strings => strings.map(paragraph).join('\n\n');
const join = (...blocks) => blocks.filter(Boolean).join('\n\n');
const worldKey = id => 'world:' + id;
const resourceKey = (world, id) => 'resource:' + world + '/' + id;
const episodeKey = id => 'episode:' + id;
const essayKey = id => 'essay:' + id;
const worksheetKey = id => 'worksheet:' + id;
const workbookKey = id => 'workbook:' + id;
const linkKey = key => 'resource:' + key;
const formatTerms = Object.fromEntries(Object.entries(data.formats).filter(([key]) => key !== 'episode').map(([key, value]) => [key,{name:value[0]}]));
Object.assign(formatTerms, {foundational:{name:'Foundational article'},journal:{name:'Journal essay'},personal:{name:'Personal story'},
  letters:{name:'Letter'},worksheet:{name:'Worksheet'},workbook:{name:'Workbook'}});
const series = {
  'repair-over-time':{name:'Repair over time',description:'Small changes, meaningful apologies and trust that takes time.'},
  'raised-to-succeed':{name:'Raised to succeed',description:'What we inherit about success, duty, and growing up.'},
  'room-to-grow':{name:'Room to grow',description:'How to guide children while leaving space for their decisions.'}
};
const worldSeries = {
  healing:'repair-over-time',apology:'repair-over-time',trust:'repair-over-time',distance:'repair-over-time',
  expectations:'raised-to-succeed',understand:'raised-to-succeed','couple-family':'raised-to-succeed',
  control:'room-to-grow','father-advice':'room-to-grow','mother-space':'room-to-grow'
};
const audiences = [...data.perspectives,
  {id:'young-parents',title:'Young parent',intro:'Notice what you are carrying into everyday moments with your child. Choose what to repeat, what to change, and what support would help you keep going.',image:'reflection.jpg', firstStep:['patterns','map-a-pattern'],groups:[
    ['What did I learn about being a parent?', ['patterns','control']],['Repair after a hard moment',['apology','father-listen','trust']]]},
  {id:'family',title:'Family',intro:'Make room for different accounts of the same history. Find one change people can choose freely and follow through on.',image:'conversation.jpg', firstStep:['healing','readiness'], groups:[
    ['Deciding what you can discuss together',['healing','difficult']],['What people can do over time',['trust','patterns','boundaries']]]}
];
const peopleFor = id => audiences.filter(audience => audience.groups.some(([, ids]) => ids.includes(id))).map(audience => audience.id);
const classes = (ids, audience, format) => ({
  chacha_topic:ids, chacha_theme:ids, chacha_perspective:audience,
  chacha_series:[...new Set(ids.map(id => worldSeries[id]).filter(Boolean))],
  ...(format ? { chacha_format:[format] } : {})
});
const refs = (keys = []) => keys.map(key => data.editorialSources[key]).filter(Boolean);
const terms = {
  chacha_topic:Object.fromEntries(data.allWorlds.map(world=>[world.id,{name:world.question}])),
  chacha_theme:Object.fromEntries(data.allWorlds.map(world=>[world.id,{name:world.theme}])),
  chacha_perspective:Object.fromEntries(audiences.map(a=>[a.id,{name:a.title,description:a.intro}])), chacha_format:formatTerms, chacha_series:series,
};
const records = [];
for (const world of data.allWorlds) {
  const journey = data.visitorJourneys[world.id];
  const why = join(heading('Why this can happen'), paragraphs(journey.why));
  const decisions = '<section class="decision-panel" id="next"><h2>What you can do next</h2>'+journey.choices.map(([title,action])=>
    '<div class="decision-option"><h3>'+esc(title)+'</h3><p>'+esc(action)+'</p></div>').join('')+'</section>';
  records.push({
    key:worldKey(world.id), type:'chacha_concern', slug:world.id, title:world.question, summary:journey.opening,
    content:join(custom(decisions),why,world.closing&&paragraph(world.closing)),terms:classes([world.id],peopleFor(world.id)),
    meta:{sources:refs(journey.sources),sections:world.sections.filter(group=>group.type!=='episode')
      .concat(world.sections.filter(group=>group.type==='episode')).map(group=>({format:group.type,title:group.heading}))},
    links:{
      start:journey.next.length?[linkKey(journey.next[0][1])]:[],
      featured:[...journey.next.slice(1).map(([, key])=>linkKey(key)),workbookKey(world.id),worksheetKey(world.id)],
      related:world.related.map(worldKey), episodes:world.episode?[episodeKey(world.episode)]:[]
    }
  });
}
for (const entry of data.library) {
  const id = entry.world.id;
  const rewrite = data.resourceRewrites[entry.id];
  const quote = entry.quote&&!rewrite ? custom('<blockquote class="featured-quote"><p>'+esc(entry.quote)+'</p><cite>Illustrative perspective</cite></blockquote>') : '';
  const steps = (entry.steps||[]).map(([title,instruction])=>join(heading(title,3),paragraph(instruction)));
  const sources = (entry.references||[]).map(row=>[...row]);
  records.push({key:resourceKey(id,entry.id),type:'chacha_resource',slug:entry.id,
    title:rewrite?.title||entry.title,summary:rewrite?.summary||entry.summary,
    content:join(quote,paragraphs(rewrite?.body||entry.body),steps.length?heading('Work through it'):'',...steps,
      entry.limitation&&join(heading('What this research can tell us'),paragraph(entry.limitation)),entry.takeaway&&paragraph(entry.takeaway)),
    terms:classes([id],peopleFor(id),entry.type), image:entry.image,
    meta:{activity:{prompts:entry.prompts||[],scenarios:entry.scenarios||[]},sources},
    links:{related:[worldKey(id),worksheetKey(id),...(['practical','starter'].includes(entry.type)?[workbookKey(id)]:[])]}
  });
}
for (const essay of data.journalArticles) {
  records.push({key:essayKey(essay.id),type:'chacha_resource',slug:essay.id,title:essay.title,summary:essay.summary,
    content:paragraphs(essay.body), terms:classes(essay.worlds,essay.audiences,'journal'),image:essay.image,
    origin:'Editorial review copy · attribution awaits approval',meta:{sources:refs(essay.sources),voice:essay.voice},
    links:{related:essay.worlds.map(worldKey),episodes:essay.episode?[episodeKey(essay.episode)]:[]}});
}
for (const episode of data.episodes) {
  const world = data.allWorlds.find(world=>world.episode===episode.id);
  const journey = data.visitorJourneys[world.id];
  records.push({key:episodeKey(episode.id),type:'chacha_episode',slug:episode.id,title:episode.title,summary:data.podcastEpisodes[episode.id],
    content:join(paragraph(data.podcastEpisodes[episode.id]),heading('Use the conversation alongside your own question'),paragraph(journey.opening)),
    terms:classes([world.id],peopleFor(world.id)),image:'conversation.jpg',meta:{video_id:episode.videoId},
    links:{related:[worldKey(world.id),...journey.next.map(([,key])=>linkKey(key))]}});
}
for (const [id, plan] of Object.entries(data.worksheetPlans)) {
  const filename = 'worksheet-'+id+'.pdf';
  fs.copyFileSync(path.join(source,'worksheets',id+'.pdf'),path.join(media,filename));
  records.push({key:worksheetKey(id),type:'chacha_resource',slug:'worksheet-'+id,title:plan.title,summary:plan.intro,
    content:join(heading('Work through these prompts'),plan.line&&paragraph('Words you could adapt · “'+plan.line+'”')),
    terms:classes([id],peopleFor(id),'worksheet'),downloads:[filename],
    meta:{activity:{prompts:plan.prompts},sources:plan.research&&data.sources[plan.research]?[data.sources[plan.research]]:[]},
    links:{related:[worldKey(id)]}});
}

function workbook(id,title,summary,worlds,dir,basename) {
  const filename = 'workbook-'+id;
  const sourceFile = path.join(dir,basename+'.md');
  const pdf = path.join(dir,basename+'.pdf');
  fs.copyFileSync(pdf,path.join(media,filename+'.pdf'));
  fs.copyFileSync(sourceFile,path.join(media,filename+'.txt'));
  const {content,notes}=printReading(sourceFile);
  records.push({key:workbookKey(id),type:'chacha_resource',slug:filename,title,summary,content,
    terms:classes(worlds,[...new Set(worlds.flatMap(peopleFor))],'workbook'),downloads:[filename+'.pdf',filename+'.txt'],
    meta:{sources:notes},links:{related:worlds.map(worldKey)}});
}

function printReading(sourceFile) {
  const lines = fs.readFileSync(sourceFile,'utf8').split(/\r?\n/).slice(1);
  const notes = [];
  const blocks = lines.filter(Boolean).map(line=>{
    const reference = line.match(/^\[(.+)\]\((https?:\/\/[^)]+)\)$/);
    if (reference) { notes.push(reference.slice(1)); return ''; }
    if (line.startsWith('### ')) return heading(line.slice(4),3);
    if (line.startsWith('## ')) return heading(line.slice(3));
    if (line.startsWith('? ')) return custom('<p><strong>'+esc(line.slice(2))+'</strong></p>');
    return paragraph(line);
  });
  return {content:join(...blocks),notes};
}
for (const [id,[title,summary]] of Object.entries(data.workbooks)) workbook(id,title,summary,[id],path.join(source,'workbooks'),id);
const priorities = path.join(__dirname,'priority-workbooks');
if (fs.existsSync(path.join(priorities,'catalog.json'))) {
  for (const {id,title,summary,worlds} of JSON.parse(fs.readFileSync(path.join(priorities,'catalog.json'),'utf8'))) {
    workbook(id,title,summary,worlds,priorities,id);
    for (const world of worlds) records.find(record=>record.key===worldKey(world)).links.featured.push(workbookKey(id));
  }
}

const pages = [
  ['home','Every family has a story. Some conversations can change it.','Find a practical next step for the family relationship that brought you here.'],
  ['questions','Explore by question','Begin with the question that is closest to what you are living through.'],
  ['perspectives','Start here','Choose the relationship you are trying to understand, or look at a familiar situation from another point of view.'],
  ['conversations','Conversations','Watch the Family Therapy Podcast and explore the questions each episode raises.'],
  ['journal','Journal','Essays on how we live together, what we inherit, and the choices we can make.'],
  ['resources','Resources','Find a guide, a different perspective, research, or a workbook you can use at your own pace.'],
  ['series','Editorial series','Follow a question across articles, conversations and practical resources.'],
  ['our-story','Our story','The Chacha Project grew out of conversations between a father and son about parenting, inherited expectations and what it takes to understand one another.'],
  ['get-involved','Get involved','Follow the Family Therapy Podcast or share a guide with someone you would like to talk with.']
];
for (const [slug,title,description] of pages) {
  const record = {key:'page:'+slug,type:'page',title,slug,content:paragraph(description),meta:{page_key:slug}};
  if (slug==='home') {
    record.image='hero.jpg';
    record.links={featured:['distance','hurt','healing','control','difficult','expectations'].map(worldKey)};
  }
  if (slug==='journal') record.links={featured:data.journalArticles.slice(0,3).map(essay=>essayKey(essay.id))};
  if (slug==='our-story') record.image='hero.jpg';
  if (slug==='get-involved') record.content=join(record.content,custom('<p><a class="button" href="https://www.youtube.com/@familytherapypodcast">Find us on YouTube</a></p>'));
  records.push(record);
}
for (const file of fs.readdirSync(source).filter(file=>file.endsWith('.jpg'))) fs.copyFileSync(path.join(source,file),path.join(media,file));
const audienceCatalog = Object.fromEntries(audiences.map(a=>[a.id,{
  image:a.image||a.id+'.jpg', start:[resourceKey(...a.firstStep)], groups:a.groups.map(([title,ids])=>[title,ids.map(worldKey)])
}]));
const navigation = ['perspectives','questions','conversations','journal','resources','our-story','get-involved'];
const catalog = {terms,records,navigation,audiences:audienceCatalog};
applyAudienceRevision(catalog,{esc,heading,paragraph,custom,join,classes});
for (const id of ['control','expectations','trust']) {
  const record=records.find(record=>record.key===worksheetKey(id));
  const sourceFile=path.join(__dirname,'audience-worksheets',id+'.md');
  const {content,notes}=printReading(sourceFile);
  const pdfName='worksheet-'+id+'.pdf', editableName='worksheet-'+id+'.txt';
  fs.copyFileSync(sourceFile,path.join(media,editableName));
  fs.copyFileSync(sourceFile.replace(/\.md$/,'.pdf'),path.join(media,pdfName));
  record.title=fs.readFileSync(sourceFile,'utf8').split(/\r?\n/,1)[0].slice(2);
  record.content=content;
  record.downloads=[pdfName,editableName];
  record.meta={sources:notes};
  record.origin='Audience-informed editorial review draft';
}
for (const id of ['apologise-to-your-child','first-honest-conversation','listen-without-defending','when-they-will-not-listen']) {
  const record=records.find(record=>record.key===workbookKey(id));
  record.origin='Audience-informed editorial review draft';
}
fs.writeFileSync(path.join(seed,'catalog.json'),JSON.stringify(catalog,null,2)+'\n');
const csvLine = fields => fields.map(field => '"' + String(field ?? '').replaceAll('"','""') + '"').join(',');
const inventory = [csvLine(['Type','Title','Slug','Stable ID','Format','Concerns','Audiences','Series','Editorial status','Download files'])];
for (const record of records) {
  const labels = taxonomy => (record.terms?.[taxonomy] || []).map(slug => terms[taxonomy][slug].name).join(' | ');
  inventory.push(csvLine([
    record.type,record.title,record.slug,record.key,labels('chacha_format'),labels('chacha_topic'),
    labels('chacha_perspective'),labels('chacha_series'),record.origin || 'Imported review copy',
    (record.downloads || []).join(' | ')
  ]));
}
fs.writeFileSync(path.join(__dirname,'inventory.csv'),'\uFEFF'+inventory.join('\r\n')+'\r\n');
console.log('Catalog created with '+records.length+' records and '+Object.keys(audienceCatalog).length+' audiences.');
