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
const worldById = new Map(editorialWorlds.map(world => [world.id, world]));
const episodeById = new Map(episodes.map(episode => [episode.id, episode]));
const worldByEpisode = new Map(editorialWorlds.filter(world => world.episode).map(world => [world.episode, world]));
const library = editorialWorlds.flatMap(world => world.sections.flatMap(section => section.resources.map(resource => ({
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
const perspectives = [
  { id: 'adult', title: 'Adult child', question: 'I want my parents to understand me.', intro: 'You may be deciding what to share, what to say for yourself, and how close you want to be.', worlds: ['understand', 'expectations', 'hurt', 'boundaries'] },
  { id: 'father', title: 'Father', question: 'My child has become distant.', intro: 'Start with what has changed between you and your child. There are ways to be curious about their experience and to take responsibility for your part.', worlds: ['distance', 'apology', 'control', 'trust'] },
  { id: 'mother', title: 'Mother', question: 'How can I reconnect with my child?', intro: 'Wanting closeness can bring up hopes and worries. Explore ways to invite connection, stay open to what you hear and respect the pace your child wants.', worlds: ['distance', 'healing', 'control', 'apology'] },
  { id: 'couple', title: 'Couple', question: 'We keep repeating family patterns.', intro: 'You may have learned different ways to handle conflict or family obligations. Start with one pattern you notice and how each of you experiences it.', worlds: ['patterns', 'difficult', 'trust', 'boundaries'] }
];

const app = document.getElementById('app');
const paragraphs = lines => lines.map(line => '<p>' + line + '</p>').join('');
const grid = (cards, style = '') => '<div class="editorial-grid ' + style + '">' + cards.join('') + '</div>';
const tag = label => '<span class="eyebrow">' + label + '</span>';
const crumb = (...parts) => '<nav aria-label="Breadcrumb" class="crumb"><a href="#home">Home</a>' + parts.map(part => '<span aria-hidden="true">/</span>' + part).join('') + '</nav>';
const topicLink = world => '<a href="#topic/' + world.id + '">' + world.theme + '</a>';
const resourcesLink = '<a href="#resources">Resources</a>';
const worldsLink = '<a href="#questions">Explore by question</a>';
const channel = 'https://www.youtube.com/@familytherapypodcast';

function worldList(worlds) {
  return '<ul class="world-list">' + worlds.map(world =>
    '<li><a href="#topic/' + world.id + '">' + tag(world.theme) + '<span>' + world.question + '</span></a></li>').join('') + '</ul>';
}

function resourceCard(world, type, entry) {
  const url = '#resource/' + world.id + '/' + entry.id;
  return '<article class="resource-card">' +
    (entry.image ? '<img class="portrait" src="' + entry.image + '" alt="" loading="lazy">' : '') +
    tag(formats[type][0]) + '<h3><a href="' + url + '">' + entry.title + '</a></h3>' +
    (entry.quote ? '<blockquote><p>“' + entry.quote + '”</p><cite>Illustrative perspective</cite></blockquote>' : '') +
    '<p>' + entry.summary + '</p></article>';
}

function episodeCard(episode) {
  const world = worldByEpisode.get(episode.id);
  return '<article class="episode-card"><a href="#item/' + episode.id + '">' +
    '<img class="episode-thumbnail" src="https://i.ytimg.com/vi/' + episode.videoId + '/mqdefault.jpg" alt="" width="320" height="180" loading="lazy">' +
    tag(world.theme) + '<h3>' + episode.title + '</h3></a><p>' + episode.summary + '</p></article>';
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

function perspectiveCards() {
  return grid(perspectives.map(person =>
    '<article class="person-card"><a href="#person/' + person.id + '"><img src="' + person.id + '.jpg" alt="" loading="lazy">' +
    '<h3>' + person.title + '</h3><p>' + person.question + '</p></a></article>'), 'four');
}

function homePage() {
  return '<div class="hero"><div>' + tag('Family · Understanding · Connection') +
    '<h1>Every family has a story. Some conversations can change it.</h1>' +
    '<p>Explore questions, honest conversations and practical resources for family relationships.</p><a class="button" href="#questions">Find a question</a></div>' +
    '<img src="hero.jpg" alt="Illustrative father and son in conversation"></div>' +
    area('What are you navigating?', worldList(editorialWorlds)) +
    area('Explore by perspective', perspectiveCards()) +
    area('Find a resource', formatLinks()) +
    area('From the podcast', grid(episodes.slice(0, 3).map(episodeCard), 'three'));
}

function formatLinks() {
  return grid(Object.entries(formats).map(([key, [, title, description]]) =>
    '<article class="format-card"><h3><a href="' + (key === 'episode' ? '#conversations' : '#resources/' + key) + '">' + title + '</a></h3><p>' + description + '</p></article>'), 'three');
}

function questionsPage() {
  return crumb('Explore by question') +
    pageIntro('Editorial worlds', 'Start with what you’re facing.', ['Choose a question to find writing, practical tools and conversations on that part of family life.']) +
    '<div class="filters"><label for="question-search">Search questions</label><input type="search" id="question-search" placeholder="Try trust, control or family"></div>' +
    '<div id="question-results">' + worldList(editorialWorlds) + '</div><p class="visually-hidden" id="question-count" role="status"></p>' +
    area('Explore by perspective', perspectiveCards());
}

function topicPage(world) {
  const entryPoints = world.entryPoints || world.sections.map(group => [group.type, group.heading]);
  const jumpLinks = '<aside class="world-jump"><h2>Where would you like to begin?</h2><ul>' +
    entryPoints.map(([type, label]) => '<li><a href="#topic/' + world.id + '/' + type + '">' + label + '</a></li>').join('') +
    '</ul></aside>';
  return crumb(worldsLink, world.theme) +
    '<div class="world-hero">' + pageIntro(world.theme, world.question, world.intro) + jumpLinks + '</div>' +
    '<div class="world-sections">' + world.sections.map(group => topicSection(world, group)).join('') + '</div>' +
    '<p class="closing-note">' + world.closing + '</p>' +
    area('Perhaps you’re also wondering…', worldList(world.related.map(id => worldById.get(id))));
}

function topicSection(world, group) {
  const id = 'section-' + group.type;
  const opening = '<section class="world-section section-' + group.type + '" id="' + id + '" aria-labelledby="' + id + '-title">' +
    tag(formats[group.type][1]) + '<h2 tabindex="-1" id="' + id + '-title">' + group.heading + '</h2>';
  if (group.type === 'episode') {
    const episode = episodeById.get(world.episode);
    return opening + '<div class="world-video"><div><h3><a href="#item/' + episode.id + '">' + episode.title + '</a></h3><p>' +
      episode.summary + '</p></div><div>' + episodePlayer(episode) + '</div></div></section>';
  }
  if (group.type === 'starter') {
    const entry = group.resources[0];
    return opening + '<div class="starter-preview"><blockquote><p>“' + entry.scenarios[0][2] + '”</p></blockquote><p><a href="#resource/' +
      world.id + '/' + entry.id + '">' + entry.title + '</a></p></div></section>';
  }
  const cards = group.resources.map(entry => resourceCard(world, group.type, entry));
  return opening + grid(cards, group.resources.length === 1 ? 'single' : group.resources.length === 2 ? 'two' : 'three') + '</section>';
}

function resourcesPage(type) {
  return crumb('Resources') + pageIntro('Resource library', 'Find something you can use.', [
    'Find a guide, an opening line, another perspective or a research reading. Filter by the kind of help you want or by a question.'
  ]) +
  '<div class="filters library-filters"><div><label for="resource-format">Resource format</label><select id="resource-format"><option value="">All formats</option>' +
  Object.entries(formats).filter(([key]) => key !== 'episode').map(([key, [, title]]) =>
    '<option value="' + key + '"' + (type === key ? ' selected' : '') + '>' + title + '</option>').join('') +
  '</select></div><div><label for="resource-world">Question</label><select id="resource-world"><option value="">All questions</option>' +
  editorialWorlds.map(world => '<option value="' + world.id + '">' + world.question + '</option>').join('') +
  '</select></div><div><label for="resource-search">Search resources</label><input type="search" id="resource-search" placeholder="Try listening or apology"></div></div>' +
  '<p id="resource-count" class="muted" role="status"></p><div id="resource-results"></div>' +
  '<p class="library-link"><a href="#conversations">Browse all podcast conversations</a></p>';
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

function resourcePage(entry) {
  const { world, type } = entry;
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
  const quote = entry.quote ? '<blockquote class="featured-quote"><p>“' + entry.quote + '”</p><cite>Illustrative perspective, not an interview quotation</cite></blockquote>' : '';
  return crumb(resourcesLink, topicLink(world), formats[type][0]) +
    '<article class="reading">' + pageIntro(formats[type][0], entry.title, [entry.summary]) + visual + quote +
    '<div class="reading-body">' + paragraphs(entry.body) + activity + (entry.takeaway ? '<p class="closing-note">' + entry.takeaway + '</p>' : '') + '</div>' +
    '<p class="library-link"><a href="#topic/' + world.id + '/' + type + '">Back to ' + world.theme.toLowerCase() + '</a></p></article>';
}

function conversationsPage() {
  return crumb('Conversations') + pageIntro('Family Therapy Podcast', 'Conversations', [
    'A father and son talk about parenting, family expectations and understanding across generations.'
  ]) + grid(episodes.map(episodeCard), 'three') + '<p class="library-link"><a href="' + channel + '">Visit the podcast on YouTube</a></p>';
}

function episodePage(episode) {
  const world = worldByEpisode.get(episode.id);
  return crumb('<a href="#conversations">Conversations</a>', world.theme) +
    '<article class="reading">' + pageIntro('Family Therapy Podcast', episode.title, [episode.summary]) + episodePlayer(episode) +
    area('Keep exploring', worldList([world])) + '</article>';
}

function perspectivePage(person) {
  const worlds = [
    ...person.worlds.map(id => worldById.get(id)),
    ...editorialWorlds.filter(world => world.audiences.includes(person.id) && !person.worlds.includes(world.id))
  ];
  return crumb(worldsLink, person.title) +
    '<div class="hero">' + pageIntro('Explore by perspective', person.title, [person.intro]) +
    '<img src="' + person.id + '.jpg" alt="Illustrative portrait"></div>' +
    area('Questions you may be exploring', worldList(worlds));
}

function journalPage() {
  const readings = library.filter(entry => entry.type === 'perspective' || entry.type === 'research');
  return crumb('Journal') + pageIntro('The Journal', 'Stories, perspectives and research', [
    'Read different accounts of family life, alongside careful summaries of what researchers have studied.'
  ]) + grid(readings.map(entry => resourceCard(entry.world, entry.type, entry)), 'three');
}

function storyPage() {
  return crumb('Our story') + '<div class="hero">' + pageIntro('Our story', 'Two generations. Two perspectives.', [
    'The Chacha Project grew out of conversations between a father and son about parenting, inherited expectations and what it takes to understand one another.',
    'The podcast sits alongside written reflections, practical guides and research readings. You can begin with a question that feels close to your own experience.'
  ]) + '<img src="hero.jpg" alt="Illustrative father and son"></div>' + area('Explore the conversations', grid(episodes.slice(0, 3).map(episodeCard), 'three'));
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

function filterQuestions() {
  const query = normalise(document.getElementById('question-search').value);
  const filtered = editorialWorlds.filter(world => matches(query, [world.question, world.theme, ...world.intro]));
  document.getElementById('question-results').innerHTML = filtered.length ? worldList(filtered) : '<p>No matching questions. Try a shorter search or clear the field.</p>';
  document.getElementById('question-count').textContent = filtered.length + ' matching questions';
}

function filterResources() {
  const type = document.getElementById('resource-format').value;
  const world = document.getElementById('resource-world').value;
  const query = normalise(document.getElementById('resource-search').value);
  const filtered = library.filter(entry => (!type || type === entry.type) && (!world || world === entry.world.id) &&
    matches(query, [entry.title, entry.summary, entry.world.question, entry.world.theme, formats[entry.type][0]]));
  document.getElementById('resource-results').innerHTML = filtered.length
    ? grid(filtered.map(entry => resourceCard(entry.world, entry.type, entry)), 'three')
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
  const [page, id, detail] = (location.hash.slice(1) || 'home').split('/');
  const world = worldById.get(id);
  const entry = page === 'resource' ? resourceByPath.get(id + '/' + detail)
    : page === 'item' && Object.hasOwn(legacyItems, id) ? resourceByPath.get(legacyItems[id]) : undefined;
  let markup;
  if (entry) markup = resourcePage(entry);
  else if (page === 'home') markup = homePage();
  else if (page === 'questions') markup = questionsPage();
  else if (page === 'topic' && world) markup = topicPage(world);
  else if (page === 'resources') markup = resourcesPage(id);
  else if (page === 'conversations') markup = conversationsPage();
  else if (page === 'item' && episodeById.has(id)) markup = episodePage(episodeById.get(id));
  else if (page === 'person' && perspectives.some(person => person.id === id)) markup = perspectivePage(perspectives.find(person => person.id === id));
  else if (page === 'journal') markup = journalPage();
  else if (page === 'story') markup = storyPage();
  else if (page === 'involved') markup = involvedPage();
  else markup = missingPage();

  app.innerHTML = markup;
  if (entry) wireResource(entry);
  if (page === 'questions') document.getElementById('question-search').addEventListener('input', filterQuestions);
  if (page === 'resources') {
    ['resource-format', 'resource-world'].forEach(filter => document.getElementById(filter).addEventListener('change', filterResources));
    document.getElementById('resource-search').addEventListener('input', filterResources);
    filterResources();
  }

  const heading = app.querySelector('h1');
  document.title = page === 'home' ? 'The Chacha Project' : heading.textContent + ' | The Chacha Project';
  const currentTab = { topic: 'questions', resource: 'resources', item: entry ? 'resources' : 'conversations', person: 'questions' }[page] || page;
  document.querySelectorAll('header a').forEach(link => {
    if (link.getAttribute('href') === '#' + currentTab) link.setAttribute('aria-current', 'page');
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
