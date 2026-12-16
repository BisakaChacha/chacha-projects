const formats = {
  reflection: ['Reflective guide', 'Reflective guides', 'Work through a question at your own pace.'],
  practical: ['Practical guide', 'Practical guides', 'Plan a next step you can take.'],
  starter: ['Conversation starter', 'Conversation starters', 'Find words for a specific situation.'],
  perspective: ['Perspective', 'Perspectives', 'See how the same moment might land differently.'],
  research: ['Research understanding', 'Research understanding', 'Read what studies explore and where their limits are.'],
  episode: ['Conversation', 'Conversations', 'Watch the Family Therapy Podcast.']
};

const episodes = [
  { id: 'silence', title: 'Why Children Stop Talking to Their Fathers', videoId: 'WJKjfy626wM', summary: 'A father and son explore control, fear and emotional distance.' },
  { id: 'hurt', title: 'Why Parents Hurt the Children They Love', videoId: '-eA1R4EgD6w', summary: 'Explore how parents can hurt their children even when they love them.' },
  { id: 'healing', title: 'Healing Begins With the Truth', videoId: '1nzvbq_Dom4', summary: 'A father and son talk about facing pain as part of healing.' },
  { id: 'control', title: 'When Love Becomes Control', videoId: 'v7kb3hTj3hQ', summary: 'A father and son discuss how control can show up in parenting.' },
  { id: 'avoid', title: 'How to Have the Conversation Your Family Keeps Avoiding', videoId: 'oWrNj83PrjQ', summary: 'Explore how families can begin difficult conversations.' },
  { id: 'fear', title: 'What We Don’t Understand About Raising Children', videoId: 'mX0aiWTBsjM', summary: 'A father and son share different perspectives on raising children.' },
  { id: 'start-over', title: 'I Quit My Job to Start Over', videoId: 'U0WBRoWFYhw', summary: 'A son asks his father if changing direction disappointed him.' }
];
const allWorlds = [...editorialWorlds, ...audienceWorlds];
const personById = new Map(perspectives.map(person => [person.id, person]));
const worldIdsFor = person => person.groups.flatMap(([, ids]) => ids);
const worldsFor = person => person ? worldIdsFor(person).map(id => worldById.get(id)) : allWorlds;
const inPath = (world, person) => !person || worldIdsFor(person).includes(world.id);
const forRole = (route, person) => '#' + route + (person ? '?for=' + person.id : '');
const worldById = new Map(allWorlds.map(world => [world.id, world]));
const episodeById = new Map(episodes.map(episode => [episode.id, episode]));
const storyById = new Map(podcastStories.map(story => [story.id, story]));
const worldByEpisode = new Map(editorialWorlds.filter(world => world.episode).map(world => [world.episode, world]));
const library = allWorlds.flatMap(world => world.sections.flatMap(section => section.resources.map(resource => ({
  ...resource, world, type: section.type
}))));
const resourceByPath = new Map(library.map(entry => [entry.world.id + '/' + entry.id, entry]));
const legacyItems = {
  pull: 'distance/estrangement',
  needed: 'distance/child-perspective',
  repair: 'apology/meaningful-apology',
  guide: 'distance/reaching-out',
  reflect: 'patterns/map-a-pattern'
};
const app = document.getElementById('app');
const paragraphs = lines => lines.map(line => '<p>' + line + '</p>').join('');
const grid = (cards, style = '') => '<div class="editorial-grid ' + style + '">' + cards.join('') + '</div>';
const tag = label => '<span class="eyebrow">' + label + '</span>';
const crumb = (...parts) => '<nav aria-label="Breadcrumb" class="crumb"><a href="#home">Home</a>' + parts.map(part => '<span aria-hidden="true">/</span>' + part).join('') + '</nav>';
const topicLink = (world, person) => '<a href="' + forRole('topic/' + world.id, person) + '">' + world.theme + '</a>';
const personLink = person => '<a href="#person/' + person.id + '">' + person.title + '</a>';
const resourcesLink = '<a href="#resources">Resources</a>';
const worldsLink = '<a href="#questions">Explore by question</a>';
const perspectivesLink = '<a href="#perspectives">Start here</a>';
const channel = 'https://www.youtube.com/@familytherapypodcast';

function worldList(worlds, person) {
  return '<ul class="world-list">' + worlds.map(world =>
    '<li><a href="' + forRole('topic/' + world.id, person) + '">' + tag(world.theme) + '<span>' + world.question + '</span></a></li>').join('') + '</ul>';
}

function resourceCard(world, type, entry, person) {
  const url = forRole('resource/' + world.id + '/' + entry.id, person);
  const adapted = podcastResourceRewrites[entry.id];
  return '<article class="resource-card">' +
    (entry.image ? '<img class="portrait" src="' + entry.image + '" alt="" loading="lazy">' : '') +
    tag(formats[type][0]) + '<h3><a href="' + url + '">' + entry.title + '</a></h3>' +
    (entry.quote && !adapted ? '<blockquote><p>“' + entry.quote + '”</p><cite>Illustrative perspective</cite></blockquote>' : '') +
    '<p>' + (adapted?.summary || entry.summary) + '</p></article>';
}

function timeLabel(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  return minutes + ':' + String(totalSeconds % 60).padStart(2, '0');
}

function watchMoments(keys, includeEpisode = true) {
  return '<ul class="watch-moments">' + keys.map(key => {
    const [episodeId, seconds, label, description] = podcastMoments[key];
    const episode = episodeById.get(episodeId);
    return '<li><a href="https://www.youtube.com/watch?v=' + episode.videoId + '&amp;t=' + seconds + 's">' +
      '<span class="moment-time">' + timeLabel(seconds) + '</span> ' + label +
      '</a>' + (includeEpisode ? '<span class="moment-episode">' + episode.title + '</span>' : '') +
      '<p>' + description + '</p></li>';
  }).join('') + '</ul>';
}

function podcastAside(heading, note, keys) {
  return '<aside class="podcast-aside"><h2>' + heading + '</h2>' + (note ? '<p>' + note + '</p>' : '') + watchMoments(keys) + '</aside>';
}

const episodeSummary = episode => podcastEpisodes[episode.id][0];

function episodeCard(episode, person) {
  const world = worldByEpisode.get(episode.id);
  return '<article class="episode-card"><a href="' + forRole('item/' + episode.id, person) + '">' +
    '<img class="episode-thumbnail" src="https://i.ytimg.com/vi/' + episode.videoId + '/mqdefault.jpg" alt="" width="320" height="180" loading="lazy">' +
    tag(world.theme) + '<h3>' + episode.title + '</h3></a><p>' + episodeSummary(episode) + '</p></article>';
}

function episodePlayer(episode) {
  return '<iframe class="video-player" src="https://www.youtube-nocookie.com/embed/' + episode.videoId + '?playsinline=1" title="' + episode.title +
    '" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>' +
    '<p><a href="https://www.youtube.com/watch?v=' + episode.videoId + '">Watch on YouTube</a></p>';
}

function pageIntro(label, title, description) {
  return '<div class="page-intro">' + tag(label) + '<h1>' + title + '</h1>' + paragraphs(description) + '</div>';
}

function area(title, content) {
  return '<section class="area"><h2>' + title + '</h2>' + content + '</section>';
}

const worksheetHref = world => 'worksheets/' + world.id + '.pdf';
const worksheetsLink = person => '<a href="' + forRole('worksheets', person) + '">Browse printable worksheets</a>';

function worksheetLink(world, label) {
  return '<a href="' + worksheetHref(world) + '" download>' + label + '</a>';
}

function worksheetsPage(person) {
  const cards = worldsFor(person).map(world => {
    const plan = worksheetPlans[world.id];
    return '<article class="resource-card">' + tag(world.theme) + '<h3>' + plan.title + '</h3><p>' + plan.intro + '</p>' +
      '<p>' + worksheetLink(world, 'Download PDF: ' + plan.title) + '</p><p><a href="' +
      forRole('topic/' + world.id, person) + '">Explore the topic</a></p></article>';
  });
  return crumb(person ? personLink(person) : resourcesLink, 'Printable worksheets') +
    pageIntro('Resources', 'Printable worksheets', [
      'Choose a one-page PDF with writing space, a line you can try, and links to the podcast moments and research behind it.'
    ]) + roleChooser(person, 'worksheets') + grid(cards, 'three');
}

function perspectiveCards() {
  return grid(perspectives.map(person =>
    '<article class="person-card"><a href="#person/' + person.id + '"><img src="' + person.id + '.jpg" alt="" loading="lazy">' +
    '<h3>' + person.title + '</h3><p>' + person.question + '</p></a></article>'), 'four');
}

function roleChooser(person, destination = 'person', path = '') {
  const choices = perspectives.map(role => {
    const href = destination === 'person' ? '#person/' + role.id : forRole(path || destination, role);
    return '<a href="' + href + '"' + (person === role ? ' aria-current="page"' : '') + '>' + role.title + '</a>';
  });
  if (destination !== 'person') {
    choices.unshift('<a href="' + forRole(path || destination) + '"' + (person ? '' : ' aria-current="page"') + '>Everyone</a>');
  }
  return '<nav class="role-chooser" aria-label="Choose a perspective">' + choices.join('') + '</nav>';
}

function homePage() {
  return '<div class="hero"><div>' + tag('Family · Understanding · Connection') +
    '<h1>Every family has a story. Some conversations can change it.</h1>' +
    '<p>Find a practical next step for the family relationship that brought you here.</p><div class="hero-actions"><a class="button" href="#perspectives">Choose a perspective</a>' + worldsLink + '</div></div>' +
    '<img src="hero.jpg" alt="Illustrative father and son in conversation"></div>' +
    area('Choose a perspective', perspectiveCards()) +
    area('What are you navigating?', worldList(editorialWorlds.slice(0, 6)) + '<p class="library-link">' + worldsLink + '</p>') +
    area('Find a resource', formatLinks() + '<p class="library-link">' + worksheetsLink() + '</p>') +
    area('From the Journal', grid(podcastStories.slice(0, 3).map(story => storyCard(story)), 'three') +
      '<p class="library-link"><a href="#journal">Explore the Journal</a></p>') +
    area('From the podcast', grid(episodes.slice(0, 3).map(episode => episodeCard(episode)), 'three'));
}

function formatLinks() {
  return grid(Object.entries(formats).map(([key, [, title, description]]) =>
    '<article class="format-card"><h3><a href="' + (key === 'episode' ? '#conversations' : '#resources/' + key) + '">' + title + '</a></h3><p>' + description + '</p></article>'), 'three');
}

function questionsPage(person) {
  return crumb('Explore by question') +
    pageIntro('Explore by question', person ? 'Questions for ' + { adult: 'adult children', father: 'fathers', mother: 'mothers', couple: 'couples' }[person.id] : 'Start with what you’re facing.',
      ['Choose a question to find a first step, writing and practical tools.']) +
    roleChooser(person, 'questions') +
    '<div class="filters"><label for="question-search">Search questions</label><input type="search" id="question-search" placeholder="Try trust, control or family"></div>' +
    '<div id="question-results">' + worldList(worldsFor(person), person) + '</div><p class="visually-hidden" id="question-count" role="status"></p>';
}

function topicPage(world, person) {
  const entryPoints = world.entryPoints || world.sections.map(group => [group.type, group.heading]);
  const jumpLinks = '<nav class="world-jump" aria-label="On this page"><h2>On this page</h2><ul>' +
    entryPoints.map(([type, label]) => '<li><a href="' + forRole('topic/' + world.id + '/' + type, person) + '">' + label + '</a></li>').join('') +
    '</ul></nav>';
  const next = world.sections.find(group => group.type === 'practical') || world.sections.find(group => group.type === 'starter') ||
    world.sections.find(group => group.type === 'reflection') || world.sections.find(group => group.type === 'perspective');
  const first = next.resources[0];
  const curated = world.related.map(id => worldById.get(id)).filter(related => inPath(related, person));
  const related = curated.length || !person ? curated : worldsFor(person).filter(other => other !== world).slice(0, 3);
  const [podcastNote, moments] = podcastTopics[world.id];
  const stories = podcastStories.filter(story => story.worlds.includes(world.id) && (!person || story.audiences.includes(person.id)));
  return crumb(person ? personLink(person) : worldsLink, world.theme) +
    '<div class="world-hero"><div>' + pageIntro(world.theme, world.question, world.intro) +
    '<div class="topic-next"><strong>Try this first</strong><p>' + first.summary + '</p><a class="button" href="' +
      forRole('resource/' + world.id + '/' + first.id, person) + '">' + first.title + '</a>' +
      '<p class="worksheet-topic-link">' + worksheetLink(world, 'Download topic worksheet (PDF)') + '</p></div></div>' + jumpLinks + '</div>' +
    podcastAside('From the podcast', podcastNote, moments) +
    '<div class="world-sections">' + world.sections.map(group => topicSection(world, group, person)).join('') + '</div>' +
    (world.closing ? '<p class="closing-note">' + world.closing + '</p>' : '') +
    (stories.length ? area('Read more in the Journal', grid(stories.map(story => storyCard(story, person)), 'three')) : '') +
    (related.length ? area('What to explore next', worldList(related, person)) : '');
}

function topicSection(world, group, person) {
  const id = 'section-' + group.type;
  const opening = '<section class="world-section section-' + group.type + '" id="' + id + '" aria-labelledby="' + id + '-title">' +
    tag(formats[group.type][1]) + '<h2 tabindex="-1" id="' + id + '-title">' + group.heading + '</h2>';
  if (group.type === 'episode') {
    const episode = episodeById.get(world.episode);
    return opening + '<div class="world-video"><div><h3><a href="' + forRole('item/' + episode.id, person) + '">' + episode.title + '</a></h3><p>' +
      episodeSummary(episode) + '</p></div><div>' + episodePlayer(episode) + '</div></div></section>';
  }
  if (group.type === 'starter') {
    const entry = group.resources[0];
    return opening + '<div class="starter-preview"><blockquote><p>“' + entry.scenarios[0][2] + '”</p></blockquote><p><a href="' +
      forRole('resource/' + world.id + '/' + entry.id, person) + '">' + entry.title + '</a></p></div></section>';
  }
  const cards = group.resources.map(entry => resourceCard(world, group.type, entry, person));
  return opening + grid(cards, group.resources.length === 1 ? 'single' : group.resources.length === 2 ? 'two' : 'three') + '</section>';
}

function resourcesPage(type, person) {
  return (person ? crumb(personLink(person), 'Resources') : crumb('Resources')) + pageIntro('Resource library', 'Find something you can use.', [
    'Find a guide, an opening line, another perspective or a research reading. Filter by the kind of help you want or by a question.'
  ]) + '<p class="library-link">' + worksheetsLink(person) + '</p>' +
  roleChooser(person, 'resources', type && Object.hasOwn(formats, type) ? 'resources/' + type : 'resources') +
  '<div class="filters library-filters"><div><label for="resource-format">Resource format</label><select id="resource-format"><option value="">All formats</option>' +
  Object.entries(formats).filter(([key]) => key !== 'episode').map(([key, [, title]]) =>
    '<option value="' + key + '"' + (type === key ? ' selected' : '') + '>' + title + '</option>').join('') +
  '</select></div><div><label for="resource-world">Question</label><select id="resource-world"><option value="">All questions</option>' +
  worldsFor(person).map(world => '<option value="' + world.id + '">' + world.question + '</option>').join('') +
  '</select></div><div><label for="resource-search">Search resources</label><input type="search" id="resource-search" placeholder="Try listening or apology"></div></div>' +
  '<p id="resource-count" class="muted" role="status"></p><div id="resource-results"></div>' +
  '<p class="library-link"><a href="' + forRole('conversations', person) + '">Browse podcast conversations</a></p>';
}

function reflectionForm(entry) {
  return '<div class="activity"><h2>Take a moment to reflect</h2><p>Writing here is optional. Entries stay on this page and are cleared when you leave.</p>' +
    entry.prompts.map((prompt, index) => '<label for="prompt-' + index + '">' + prompt +
      '</label><textarea rows="2" id="prompt-' + index + '" aria-describedby="reflection-privacy"></textarea>').join('') +
    '<p id="reflection-privacy" class="muted">Your writing is never sent or saved by this site.</p>' +
    '<button type="button" data-copy="reflection">Copy my reflections</button><p class="feedback" role="status"></p></div>';
}

function scenarioMarkup(scenario) {
  const [, avoid, suggestion] = scenario;
  return '<p class="eyebrow">Words that may create more distance</p><p>“' + avoid + '”</p>' +
    '<p class="eyebrow">A different way to begin</p><blockquote><p id="starter-text">“' + suggestion + '”</p></blockquote>';
}

function resourcePage(entry, person) {
  const { world, type } = entry;
  const adapted = podcastResourceRewrites[entry.id];
  const note = podcastResourceNotes[entry.id];
  let activity = '';
  if (entry.prompts) activity = reflectionForm(entry);
  if (entry.steps) activity = '<ol class="steps">' + entry.steps.map(([heading, instruction]) => '<li><h2>' +
    heading + '</h2><p>' + instruction + '</p></li>').join('') + '</ol>';
  if (entry.scenarios) activity = '<div class="activity"><label for="scenario">What situation are you facing?</label><select id="scenario">' +
    entry.scenarios.map(([label], index) => '<option value="' + index + '">' + label + '</option>').join('') +
    '</select><div class="scenario-text" id="scenario-text" aria-live="polite">' + scenarioMarkup(entry.scenarios[0]) + '</div>' +
    '<button type="button" data-copy="starter">Copy conversation starter</button><p class="feedback" role="status"></p></div>';
  if (entry.references) activity = '<div class="activity"><h2>What this research can tell us</h2><p>' +
    entry.limitation + '</p><h3>Sources</h3><ul class="sources">' + entry.references.map(([label, href]) =>
      '<li><a href="' + href + '">' + label + '</a></li>').join('') + '</ul></div>';
  const visual = entry.image ? '<img class="article-image" src="' + entry.image + '" alt="Illustrative portrait">' : '';
  const quote = entry.quote && !adapted ? '<blockquote class="featured-quote"><p>“' + entry.quote + '”</p><cite>Illustrative perspective, not an interview quotation</cite></blockquote>' : '';
  const podcast = adapted ? podcastAside('Watch the moments behind this piece', '', adapted.moments)
    : note ? podcastAside('From the podcast', note[0], [note[1]]) : '';
  return crumb(person ? personLink(person) : resourcesLink, topicLink(world, person), formats[type][0]) +
    '<article class="reading">' + pageIntro(adapted ? 'Perspective from the podcast' : formats[type][0], entry.title, [adapted?.summary || entry.summary]) + visual + quote +
    '<div class="reading-body">' + paragraphs(adapted?.body || entry.body) + (type === 'research' ? activity + podcast : podcast + activity) +
    (entry.takeaway ? '<p class="closing-note">' + entry.takeaway + '</p>' : '') + '</div>' +
    '<p class="worksheet-topic-link">' + worksheetLink(world, 'Download topic worksheet (PDF)') + '</p>' +
    '<div class="resource-footer"><a href="' + forRole('topic/' + world.id + '/' + type, person) + '">Back to ' + world.theme.toLowerCase() +
    '</a> · <a href="' + forRole('resources', person) + '">Browse the library</a></div></article>';
}

function conversationsPage(person) {
  const selected = episodes.filter(episode => inPath(worldByEpisode.get(episode.id), person));
  return (person ? crumb(personLink(person), 'Conversations') : crumb('Conversations')) + pageIntro('Family Therapy Podcast', 'Conversations', [
    'A father and son talk about parenting, family expectations and understanding across generations.'
  ]) + roleChooser(person, 'conversations') + grid(selected.map(episode => episodeCard(episode, person)), 'three') +
    '<p class="library-link"><a href="' + channel + '">Visit the podcast on YouTube</a></p>';
}

function episodePage(episode, person) {
  const world = worldByEpisode.get(episode.id);
  const [, moments] = podcastEpisodes[episode.id];
  return crumb('<a href="' + forRole('conversations', person) + '">Conversations</a>', world.theme) +
    '<article class="reading">' + pageIntro('Family Therapy Podcast', episode.title, [episodeSummary(episode)]) + episodePlayer(episode) +
    area('Watch by moment', watchMoments(moments, false)) + area('Keep exploring', worldList([world], person)) + '</article>';
}

function perspectivePage(person) {
  const first = resourceByPath.get(person.firstStep.join('/'));
  const groups = person.groups.map(([heading, ids]) => '<section class="role-group"><h3>' + heading + '</h3>' +
    worldList(ids.map(id => worldById.get(id)), person) + '</section>').join('');
  return crumb(perspectivesLink, person.title) + roleChooser(person) +
    '<div class="role-hero">' + pageIntro('Explore by perspective', person.title, [person.intro]) +
    '<img src="' + person.id + '.jpg" alt="Illustrative portrait"></div>' +
    '<div class="role-quick"><div>' + tag('A place to start') + '<h2>' + first.title + '</h2><p>' + first.summary + '</p></div><a class="button" href="' +
    forRole('resource/' + first.world.id + '/' + first.id, person) + '">Open the guide</a></div>' +
    area('Questions you may be exploring', groups) +
    '<p class="library-link"><a href="' + forRole('resources', person) + '">Browse resources for this perspective</a> · ' + worksheetsLink(person) + '</p>';
}

function perspectivesPage() {
  return crumb('Start here') + pageIntro('Find the right starting point', 'Who are you here for?', [
    'Choose the perspective that fits the relationship you want to work on. You can switch at any time.'
  ]) + perspectiveCards() + '<p class="library-link">' + worldsLink + '</p>';
}

function storyCard(story, person) {
  return '<article class="resource-card">' + tag(story.voice) + '<h3><a href="' + forRole('journal/' + story.id, person) + '">' +
    story.title + '</a></h3><p>' + story.summary + '</p></article>';
}

function journalPage(person) {
  const stories = podcastStories.filter(story => !person || story.audiences.includes(person.id));
  const readings = library.filter(entry => inPath(entry.world, person));
  const lead = readings.filter(entry => ['parent-perspective', 'child-perspective'].includes(entry.id));
  const cards = type => readings.filter(entry => entry.type === type)
    .filter(entry => !lead.includes(entry))
    .map(entry => resourceCard(entry.world, entry.type, entry, person));
  const perspectives = cards('perspective');
  const research = cards('research');
  return crumb('Journal') + pageIntro('The Journal', 'What we’re learning from our conversations', [
    'Essays adapted from George Chacha and his son’s Family Therapy Podcast conversations. Follow the time links to hear the exchanges that informed each piece.'
  ]) + roleChooser(person, 'journal') +
    (lead.length ? area('Two sides of the same relationship', grid(lead.map(entry => resourceCard(entry.world, entry.type, entry, person)), 'two')) : '') +
    area('Essays from the podcast', grid(stories.map(story => storyCard(story, person)), 'three')) +
    (perspectives.length ? area('More perspectives', grid(perspectives, 'three')) : '') +
    (research.length ? area('Research readings', grid(research, 'three')) : '');
}

function journalStoryPage(story, person) {
  const worlds = story.worlds.map(id => worldById.get(id)).filter(world => inPath(world, person));
  return crumb('<a href="' + forRole('journal', person) + '">Journal</a>', story.title) +
    '<article class="reading">' + pageIntro(story.voice, story.title, [story.summary]) +
    '<p class="muted">Adapted from the Family Therapy Podcast by The Chacha Project.</p>' +
    '<div class="reading-body">' + paragraphs(story.body) + podcastAside('Watch the moments behind this essay', '', story.moments) + '</div>' +
    (worlds.length ? area('Find a practical next step', worldList(worlds, person)) : '') + '</article>';
}

function storyPage() {
  return crumb('Our story') + '<div class="hero">' + pageIntro('Our story', 'Two generations. Two perspectives.', [
    'The Chacha Project grew out of conversations between a father and son about parenting, inherited expectations and what it takes to understand one another.',
    'The podcast sits alongside written reflections, practical guides and research readings. You can begin with a question that feels close to your own experience.'
  ]) + '<img src="hero.jpg" alt="Illustrative father and son"></div>' + area('Explore the conversations', grid(episodes.slice(0, 3).map(episode => episodeCard(episode)), 'three'));
}

function involvedPage() {
  return crumb('Get involved') + pageIntro('Get involved', 'Keep the conversation going.', [
    'Follow the Family Therapy Podcast or share a question or resource with someone you want to talk with.'
  ]) + '<p><a class="button" href="' + channel + '">Find us on YouTube</a></p>' +
    area('Find something to share', formatLinks());
}

function missingPage() {
  return pageIntro('The Chacha Project', 'This page could not be found.', ['Try starting from the questions or the resource library.']) +
    '<p>' + worldsLink + ' · ' + resourcesLink + '</p>';
}

const normalise = value => value.toLowerCase().normalize('NFKD').replace(/[’']/g, '').replace(/apologi[sz]/g, 'apologis').trim();
const matches = (query, fields) => query.split(/\s+/).every(word => normalise(fields.join(' ')).includes(word));

function filterQuestions(person) {
  const query = normalise(document.getElementById('question-search').value);
  const filtered = worldsFor(person).filter(world => matches(query, [world.question, world.theme, ...world.intro]));
  document.getElementById('question-results').innerHTML = filtered.length ? worldList(filtered, person) : '<p>No matching questions. Try a shorter search or clear the field.</p>';
  document.getElementById('question-count').textContent = filtered.length + ' matching questions';
}

function filterResources(person) {
  const type = document.getElementById('resource-format').value;
  const world = document.getElementById('resource-world').value;
  const query = normalise(document.getElementById('resource-search').value);
  const filtered = library.filter(entry => inPath(entry.world, person) && (!type || type === entry.type) && (!world || world === entry.world.id) &&
    matches(query, [entry.title, podcastResourceRewrites[entry.id]?.summary || entry.summary, entry.world.question, entry.world.theme, formats[entry.type][0]]));
  document.getElementById('resource-results').innerHTML = filtered.length
    ? grid(filtered.map(entry => resourceCard(entry.world, entry.type, entry, person)), 'three')
    : '<p>No matching resources. Try changing a filter or searching for fewer words.</p>';
  document.getElementById('resource-count').textContent = filtered.length === 1 ? '1 resource' : filtered.length + ' resources';
}

async function copyText(text, feedback) {
  try {
    await navigator.clipboard.writeText(text);
    feedback.textContent = 'Copied to your clipboard.';
  } catch {
    feedback.textContent = 'Clipboard access is unavailable. You can select and copy the text manually.';
  }
}

function wireResource(entry) {
  const button = app.querySelector('[data-copy]');
  if (!button) return;
  const feedback = app.querySelector('.feedback');
  if (entry.prompts) {
    button.addEventListener('click', () => {
      const responses = entry.prompts.map((prompt, index) => [prompt, document.getElementById('prompt-' + index).value.trim()]);
      const text = responses.filter(([, answer]) => answer).map(([prompt, answer]) => prompt + '\n' + answer).join('\n\n');
      if (text) copyText(text, feedback);
      else feedback.textContent = 'Write a reflection before copying.';
    });
  } else {
    const selector = document.getElementById('scenario');
    selector.addEventListener('change', () => {
      document.getElementById('scenario-text').innerHTML = scenarioMarkup(entry.scenarios[selector.value]);
      feedback.textContent = '';
    });
    button.addEventListener('click', () => copyText(entry.scenarios[selector.value][2], feedback));
  }
}

function render(navigate = false) {
  const [path, search] = (location.hash.slice(1) || 'home').split('?');
  const [page, id, detail] = path.split('/');
  const world = worldById.get(id);
  const story = page === 'journal' ? storyById.get(id) : undefined;
  const entry = page === 'resource' ? resourceByPath.get(id + '/' + detail)
    : page === 'item' && Object.hasOwn(legacyItems, id) ? resourceByPath.get(legacyItems[id]) : undefined;
  const ownerWorld = entry?.world || (page === 'topic' ? world : page === 'item' ? worldByEpisode.get(id) : undefined);
  const requested = personById.get(new URLSearchParams(search).get('for'));
  const outsidePath = (ownerWorld && !inPath(ownerWorld, requested)) || (story && requested && !story.audiences.includes(requested.id));
  const person = page === 'person' ? personById.get(id) : outsidePath ? undefined : requested;
  let markup;
  if (entry) markup = resourcePage(entry, person);
  else if (page === 'home') markup = homePage();
  else if (page === 'perspectives') markup = perspectivesPage();
  else if (page === 'questions') markup = questionsPage(person);
  else if (page === 'topic' && world) markup = topicPage(world, person);
  else if (page === 'resources') markup = resourcesPage(id, person);
  else if (page === 'worksheets') markup = worksheetsPage(person);
  else if (page === 'conversations') markup = conversationsPage(person);
  else if (page === 'item' && episodeById.has(id)) markup = episodePage(episodeById.get(id), person);
  else if (page === 'person' && person) markup = perspectivePage(person);
  else if (page === 'journal' && story) markup = journalStoryPage(story, person);
  else if (page === 'journal' && !id) markup = journalPage(person);
  else if (page === 'story') markup = storyPage();
  else if (page === 'involved') markup = involvedPage();
  else markup = missingPage();

  app.innerHTML = markup;
  if (entry) wireResource(entry);
  if (page === 'questions') document.getElementById('question-search').addEventListener('input', () => filterQuestions(person));
  if (page === 'resources') {
    ['resource-format', 'resource-world'].forEach(filter => document.getElementById(filter).addEventListener('change', () => filterResources(person)));
    document.getElementById('resource-search').addEventListener('input', () => filterResources(person));
    filterResources(person);
  }

  const heading = app.querySelector('h1');
  document.title = page === 'home' ? 'The Chacha Project' : heading.textContent + ' | The Chacha Project';
  const currentTab = { topic: 'questions', resource: 'resources', worksheets: 'resources', item: entry ? 'resources' : 'conversations', person: 'perspectives' }[page] || page;
  document.querySelectorAll('header a').forEach(link => {
    const target = link.getAttribute('href').slice(1).split('?')[0];
    if (['questions', 'resources', 'conversations', 'journal'].includes(target)) link.href = forRole(target, person);
    if (target === currentTab) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  const sectionHeading = page === 'topic' && world ? document.getElementById('section-' + detail + '-title') : null;
  if (sectionHeading) {
    sectionHeading.focus({ preventScroll: true });
    sectionHeading.scrollIntoView();
  } else {
    if (navigate) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    window.scrollTo(0, 0);
  }
}

document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  app.focus();
  app.scrollIntoView();
});
window.addEventListener('hashchange', () => render(true));
render();
