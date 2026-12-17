const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const catalog = JSON.parse(fs.readFileSync(path.join(__dirname, 'chacha-core/seed/catalog.json'), 'utf8'));
const byKey = new Map(catalog.records.map(record => [record.key, record]));
assert.equal(catalog.records.length, byKey.size);
assert.equal(catalog.records.filter(record => record.type === 'chacha_concern').length, 19);
assert.equal(catalog.records.filter(record => record.type === 'chacha_episode').length, 7);
assert.ok(catalog.records.filter(record => record.type === 'chacha_episode').every(record=>/^[\w-]{11}$/.test(record.meta.video_id)));
assert.equal(Object.keys(catalog.audiences).length, 6);
assert.equal(catalog.records.flatMap(record => record.downloads || []).filter(file => file.endsWith('.pdf')).length, 25);
for (const record of catalog.records) {
  for (const [kind, items] of Object.entries(record.links || {})) {
    for (const key of items) {
      // Phase Two suggests a same-topic workbook when one exists.
      const optionalWorkbook = kind!=='start' && key==='workbook:'+record.key.split(':')[1].split('/')[0];
      assert.ok(byKey.has(key) || optionalWorkbook, record.key + ' → ' + key);
    }
  }
  for (const [taxonomy, terms] of Object.entries(record.terms || {})) {
    for (const slug of terms) assert.ok(catalog.terms[taxonomy][slug], record.key + ' → ' + slug);
  }
  for (const file of record.downloads || []) {
    const bytes = fs.readFileSync(path.join(__dirname, 'chacha-core/seed/media', file));
    assert.ok(bytes.length > 200, file);
    if (file.endsWith('.pdf')) assert.equal(bytes.subarray(0, 5).toString(), '%PDF-');
  }
}
for (const [id, audience] of Object.entries(catalog.audiences)) {
  assert.ok(byKey.has(audience.start[0]), id);
  for (const [, keys] of audience.groups) {
    for (const key of keys) assert.ok(byKey.get(key)?.terms.chacha_perspective.includes(id), id + ' → ' + key);
  }
}
console.log('Catalog verified · 126 canonical records, six scoped audiences, seven videos and 25 PDFs.');

const base = process.argv[2];
if (!base) process.exit(0);
const cookies = new Map();
async function request(route, redirects = 0) {
  assert.ok(redirects < 6, route);
  const headers = Object.fromEntries(cookies.size ? [['cookie', Array.from(cookies, ([key, value]) => key + '=' + value).join('; ')]] : []);
  const response = await fetch(new URL(route, base), { headers, redirect: 'manual', signal:AbortSignal.timeout(50000) });
  for (const value of response.headers.getSetCookie()) {
    const [key, ...rest] = value.split(';', 1)[0].split('=');
    cookies.set(key, rest.join('='));
  }
  if (response.status >= 300 && response.status < 400) return request(response.headers.get('location'), redirects + 1);
  assert.equal(response.status, 200, route);
  return response;
}

async function run() {
  const journeys = {
    '/': ['What are you navigating?', 'Why don’t my children talk to me?'],
    '/question/understand/': ['they still dismiss it', 'How to talk to a parent who rarely listens', 'When your parent will not listen'],
    '/resource/being-heard/': ['There’s no room to continue', 'data-starter', 'When another conversation is too costly'],
    '/question/distance/': ['stopped answering', 'The adult child’s world', 'Should I reach out to my adult child?', 'WJKjfy626wM'],
    '/perspective/mother/': ['My experience and my child’s safety', 'When you’re worried about how your children are being treated'],
    '/resource/step-out/': ['If you or your child fear retaliation', 'child protection service'],
    '/question/control/': ['A teenager has broken a shared rule', 'Guide your child without taking over'],
    '/question/expectations/': ['I depend on support that could be withdrawn', 'Helping your family without losing yourself'],
    '/question/healing/': ['They repeatedly decline', 'Forgiveness, reconciliation and boundaries', 'When a parent dies before you could talk'],
    '/resource/after-a-parent-dies/': ['Give the unfinished conversation somewhere to go', 'data-reflection', 'autocomplete="off"'],
    '/resource/different-timelines/': ['If faith is part of the decision', 'What does it mean to honour a parent?'],
    '/journal/': ['What does it mean to honour a parent?', 'What we owe each other after we grow up'],
    '/resource/honour-and-boundaries/': ['Perhaps there are promises a family can keep in more than one way.'],
    '/wp-admin/': ['Dashboard', 'chacha_resource', 'chacha_concern'],
  };
  for (const [route, checks] of Object.entries(journeys)) {
    const body = await (await request(route)).text();
    const text = body.replaceAll('&#8217;', '’').replaceAll('&#8220;', '“').replaceAll('&#8221;', '”');
    for (const check of checks) assert.ok(text.includes(check), route + ' missing ' + check);
    if (route.includes('after-a-parent-dies') || route.includes('honour-and-boundaries')) assert.ok(!text.includes('youtube-nocookie.com'), route);
    console.log('WordPress route checked · ' + route);
  }
  for (const route of ['/resource/worksheet-control/','/resource/worksheet-expectations/','/resource/worksheet-trust/','/resource/workbook-when-they-will-not-listen/']) {
    const page=await (await request(route)).text();
    const downloads=[...page.matchAll(/<a download href="([^"]+)">/g)].map(([, url])=>url);
    assert.equal(downloads.length,2,route);
    for (const url of downloads) {
      const downloaded = Buffer.from(await (await request(url)).arrayBuffer());
      const local=fs.readFileSync(path.join(__dirname,'chacha-core/seed/media',path.basename(new URL(url).pathname)));
      assert.deepEqual(downloaded,local,url);
    }
    console.log('Verified PDF and editable text download · ' + route);
  }
}
run().catch(error => { console.error(error.message); process.exitCode=1; });
