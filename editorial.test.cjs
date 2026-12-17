const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const read = (filename, encoding) => readFileSync(path.join(__dirname, filename), encoding);
const element = () => ({
  value: '', innerHTML: '', textContent: '',
  querySelector() { return this; },
  addEventListener() {},
  getAttribute() { return '#home'; },
  setAttribute() {},
  focus() {},
  scrollIntoView() {}
});
const nodes = new Map();
const document = {
  getElementById(id) {
    if (!nodes.has(id)) nodes.set(id, element());
    return nodes.get(id);
  },
  querySelector: element,
  querySelectorAll: () => []
};
const location = { hash: '' };
const context = vm.createContext({
  document, location, URLSearchParams,
  window: { addEventListener() {}, scrollTo() {} }
});
for (const [, filename] of read('index.html', 'utf8').matchAll(/<script src="([^"]+)"/g)) {
  vm.runInContext(read(filename, 'utf8'), context, { filename });
}
const evaluate = expression => vm.runInContext(expression, context);
const topics = Array.from(evaluate('allWorlds.map(world => world.id)'));
const audiences = Array.from(evaluate('perspectives.map(person => [person.id, worldIdsFor(person)])'));

function visit(route) {
  location.hash = '#' + route;
  evaluate('render()');
  return document.getElementById('app').innerHTML;
}

test('all 19 question routes lead with options and have working printables', () => {
  assert.equal(topics.length, 19);
  let embeddedTopics = 0;
  for (const id of topics) {
    const page = visit('topic/' + id);
    assert.match(page, /section-next-title/);
    assert.ok(page.indexOf('section-next-title') < page.indexOf('section-understand-title'), id);
    assert.ok(page.includes('worksheets/' + id + '.pdf'), id);
    assert.equal(read('worksheets/' + id + '.pdf').subarray(0, 5).toString(), '%PDF-');
    if (page.includes('<iframe')) embeddedTopics++;
    for (const [, resource] of page.matchAll(/href="#(resource\/[^"?]+)/g)) {
      assert.ok(visit(resource).includes('Breadcrumb'), resource);
      assert.ok(!visit(resource).includes('Page not found'), resource);
    }
  }
  assert.equal(embeddedTopics, 7);
});

test('role pages and related questions retain the selected audience', () => {
  for (const [role, ids] of audiences) {
    const page = visit('person/' + role);
    for (const [, id] of page.matchAll(/href="#topic\/([^"?]+)/g)) assert.ok(ids.includes(id), role + '/' + id);
    for (const id of ids) {
      const scopedTopic = visit('topic/' + id + '?for=' + role);
      for (const [, related, selectedRole] of scopedTopic.matchAll(/href="#topic\/([^"?/]+)(?:\/[^"?]+)?\?for=([^"&]+)/g)) {
        assert.ok(ids.includes(related), role + '/' + related);
        assert.equal(selectedRole, role);
      }
    }
  }
  assert.doesNotMatch(visit('person/father'), /Why do my parents hurt me\?|How do I stop living to please my parents\?/);
});

test('all resource and Journal routes render, with optional Journal video', () => {
  const resources = evaluate('Array.from(resourceByPath.keys())');
  const essays = evaluate('Array.from(storyById.keys())');
  assert.equal(resources.length, 53);
  assert.equal(essays.length, 11);
  for (const id of resources) assert.match(visit('resource/' + id), /aria-label="Breadcrumb"/);
  const essayPages = Array.from(essays, id => visit('journal/' + id));
  for (const page of essayPages) assert.match(page, /aria-label="Breadcrumb"/);
  assert.equal(essayPages.filter(page => page.includes('<iframe')).length, 2);
});

test('the two longer workbooks have editable downloads and PDF files', () => {
  const directory = visit('worksheets');
  for (const id of ['distance', 'difficult']) {
    assert.match(directory, new RegExp('workbooks/' + id + '\\.md" download'));
    assert.match(visit('topic/' + id), new RegExp('workbooks/' + id + '\\.pdf" download'));
    assert.equal(read('workbooks/' + id + '.pdf').subarray(0, 5).toString(), '%PDF-');
    assert.ok(read('workbooks/' + id + '.md', 'utf8').length > 2000);
  }
});
