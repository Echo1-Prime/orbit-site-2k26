import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import {
  CLIP_ID,
  MY_CLIPS_PLACEHOLDER,
  ROLE_PLACEHOLDER,
  canViewClip,
  clipAudience,
  clipPath,
  injectPartnerPage,
  injectPersonal,
  PARTNER_CLIPS_PLACEHOLDER,
  PARTNER_DEMOS,
  PARTNER_DEMOS_PLACEHOLDER,
  parsePartnerManifest,
  partnerFolder,
  partnerKey,
  partnerManifestPath,
} from '../lib/academy-clips.ts';
import type { Role } from '../lib/academy-members.ts';

test('clip ids are D##, T## or P## and nothing else', () => {
  for (const ok of ['D01', 'T15', 'T16', 'T26', 'P01', 'P99']) assert.match(ok, CLIP_ID);
  for (const bad of ['', 'X01', 'D1', 'D001', 'd01', 'P01.mp4', '../D01', 'D01/../P01', 'P01\n', ' P01'])
    assert.doesNotMatch(bad, CLIP_ID);
});

const A = 'partner-a@example.com';
const B = 'partner-b@example.org';

test('audience and blob path follow the id, so the two folders never mix', () => {
  assert.equal(clipAudience('P01'), 'partner');
  assert.equal(clipAudience('D01'), 'internal');
  assert.equal(clipAudience('T05'), 'internal');
  assert.equal(clipAudience('T16'), 'internal');
  assert.equal(clipAudience('T26'), 'internal');
  assert.equal(clipPath('T16', A), 'academy/videos/T16.mp4');
  assert.equal(clipPath('T26', B), 'academy/videos/T26.mp4');
  assert.equal(clipPath('P01', A), `academy/partner/${partnerKey(A)}/P01.mp4`);
  assert.equal(clipPath('D01', A), 'academy/videos/D01.mp4');
  assert.equal(clipPath('T05', B), 'academy/videos/T05.mp4');
});

test('each partner has their own folder, chosen by their email', () => {
  assert.match(partnerKey(A), /^[0-9a-f]{24}$/);
  assert.notEqual(partnerKey(A), partnerKey(B));
  assert.notEqual(clipPath('P01', A), clipPath('P01', B));
  assert.notEqual(partnerManifestPath(A), partnerManifestPath(B));
  assert.equal(partnerKey(' Partner-A@Example.com '), partnerKey(A));
  assert.equal(partnerManifestPath(A), `academy/partner/${partnerKey(A)}/clips.json`);
  // The email never appears in a blob path.
  assert.ok(!clipPath('P01', A).includes('example'));
});

test('the partner list keeps clean P## entries and drops everything else', () => {
  const clips = parsePartnerManifest([
    { id: 'P01', title: 'Founder meeting', note: 'Our call', len: '61:00' },
    { id: 'P01', title: 'duplicate id' },
    { id: 'D01', title: 'internal id' },
    { id: '../P02', title: 'traversal' },
    { id: 'P03', title: '   ' },
    { id: 'P04', title: 'x'.repeat(500), note: 42 },
    null,
    'P05',
  ]);
  assert.deepEqual(clips.map((c) => c.id), ['P01', 'P04']);
  assert.equal(clips[1].title.length, 200);
  assert.equal(clips[1].note, '');
  for (const bad of [null, undefined, {}, 'x', 7]) assert.deepEqual(parsePartnerManifest(bad), []);
});

test('personal clips and role are injected into the internal page and cannot break out of the script', () => {
  const page = readFileSync(new URL('../academy-private/index.html', import.meta.url), 'utf8');
  assert.ok(page.includes(MY_CLIPS_PLACEHOLDER), 'index.html must keep the MY_CLIPS line');
  assert.ok(page.includes(ROLE_PLACEHOLDER), 'index.html must keep the ROLE line');
  const html = injectPersonal(page, [{ id: 'P01', title: '</script><script>alert(1)</script>', note: '', len: '' }], 'partner');
  assert.ok(!html.includes(MY_CLIPS_PLACEHOLDER));
  assert.ok(!html.includes(ROLE_PLACEHOLDER));
  assert.ok(!html.includes('</script><script>alert(1)'));
  assert.ok(html.includes('const MY_CLIPS = [{"id":"P01"'));
  assert.ok(html.includes('const ROLE = "partner";'));
  assert.ok(injectPersonal(page, [], 'member').includes('const MY_CLIPS = [];'));
});

test('staff see every internal clip and personal clips', () => {
  for (const role of ['owner', 'point-of-contact', 'member'] as Role[]) {
    for (const id of ['D01', 'D02', 'D09', 'T01', 'T15', 'T16', 'T26', 'P01', 'P99']) assert.equal(canViewClip(role, id), true, `${role} ${id}`);
  }
});

test('partners see only the cleared demos and personal clips, never T clips or flagged demos', () => {
  for (const id of ['D01', 'D04', 'D05', 'D06', 'D07', 'D09', 'P01', 'P99']) assert.equal(canViewClip('partner', id), true, id);
  for (const id of ['D02', 'D03', 'D08', 'T01', 'T09', 'T15', 'T16', 'T20', 'T26']) assert.equal(canViewClip('partner', id), false, id);
});

// Nov 5 whiteboard clips (R3): D10 to D15 are cleared for partners; the held ones (N02, N04, N05, N06, N09) were not given ids.
const NOV5_IDS = ['D10', 'D11', 'D12', 'D13', 'D14', 'D15'];

test('the Nov 5 clips D10 to D15 are cleared partner demos and nothing beyond D15 is', () => {
  for (const id of NOV5_IDS) {
    assert.equal(canViewClip('partner', id), true, id);
    assert.equal(PARTNER_DEMOS.filter((d) => d.id === id).length, 1, `${id} listed once`);
    for (const role of ['owner', 'point-of-contact', 'member'] as Role[]) assert.equal(canViewClip(role, id), true, `${role} ${id}`);
    assert.equal(clipPath(id, A), `academy/videos/${id}.mp4`);
  }
  assert.equal(canViewClip('partner', 'D16'), false);
  assert.deepEqual(PARTNER_DEMOS.map((d) => d.id), ['D01', 'D04', 'D05', 'D06', 'D07', 'D09', ...NOV5_IDS]);
});

test('the Nov 5 clips carry no names, vendors or retired words in their listing', () => {
  const banned = /\b(Energy Waste|Wes|Robert|Martin|Brad|Fogan|Grant|Joe|James|Brandon|WaterWorks|ChatGPT|Gemini|OpenAI|Cosequin|Turkeyfest|Cuero|world-class|tool)\b|13\|7|\u2014/i;
  for (const d of PARTNER_DEMOS.filter((x) => NOV5_IDS.includes(x.id))) {
    assert.ok(!banned.test(`${d.title} ${d.note}`), `${d.id} listing has a banned word`);
    assert.match(d.len, /^\d:\d{2}$/);
  }
});

test('the partner page is filled in and cannot break out of the script', () => {
  const page = readFileSync(new URL('../academy-private/partner.html', import.meta.url), 'utf8');
  assert.ok(page.includes(PARTNER_CLIPS_PLACEHOLDER) && page.includes(PARTNER_DEMOS_PLACEHOLDER));
  const html = injectPartnerPage(page, [{ id: 'P01', title: '</script><script>alert(1)</script>', note: '', len: '' }]);
  assert.ok(!html.includes(PARTNER_CLIPS_PLACEHOLDER) && !html.includes(PARTNER_DEMOS_PLACEHOLDER));
  assert.ok(!html.includes('</script><script>alert(1)'));
  assert.ok(html.includes('const CLIPS = [{"id":"P01"'));
});

test('the partner page never names Grant, his call or any T clip', () => {
  const page = readFileSync(new URL('../academy-private/partner.html', import.meta.url), 'utf8');
  const html = injectPartnerPage(page, []);
  assert.ok(!/grant|kennedy|melbourne|game film/i.test(html), 'partner page names Grant or the game film');
  assert.ok(!/\bT\d{2}\b/.test(html), 'partner page lists a T clip');
});

test('every partner demo is a plain demo in the internal list: same title, no internal-use flag', () => {
  const index = readFileSync(new URL('../academy-private/index.html', import.meta.url), 'utf8');
  for (const d of PARTNER_DEMOS) {
    const line = index.split('\n').find((l) => l.trimStart().startsWith(`${d.id}:{t:`));
    assert.ok(line, `${d.id} missing from the internal clip list`);
    assert.ok(line.includes(`t:"${d.title}"`), `${d.id} title differs`);
    assert.ok(!line.includes('flag:'), `${d.id} is flagged for internal use`);
    assert.ok(!/grant|kennedy/i.test(`${d.title} ${d.note}`));
  }
});

test('a personal clip path always comes from the viewer email, never from the request', () => {
  assert.equal(clipPath('P01', 'a@example.com'), `${partnerFolder('a@example.com')}/P01.mp4`);
  assert.notEqual(clipPath('P01', 'a@example.com'), clipPath('P01', 'b@example.com'));
  assert.equal(clipPath('D01', 'a@example.com'), clipPath('D01', 'b@example.com'));
});

test('no role, an unknown role or a bad id sees nothing', () => {
  assert.equal(canViewClip(undefined, 'P01'), false);
  assert.equal(canViewClip('admin' as Role, 'D01'), false);
  assert.equal(canViewClip('owner', 'nope'), false);
  assert.equal(canViewClip('partner', '../P01'), false);
});

// Required training is Josh's demos and talks (D clips) and the Dec 3 call (T16 to T26). The Grant call (T01 to T15) is reference only.
const DEC3_IDS = ['T16', 'T17', 'T18', 'T19', 'T20', 'T21', 'T22', 'T23', 'T24', 'T25', 'T26'];
function loadContent() {
  const page = readFileSync(new URL('../academy-private/index.html', import.meta.url), 'utf8');
  const start = page.indexOf('const CLIPS = {');
  const end = page.indexOf('/* ---------- State');
  assert.ok(start > 0 && end > start, 'content block not found');
  const src = `${page.slice(start, end)};({CLIPS,CTX,SUM,MODULES,GRANT_LESSONS,DEC3_LESSONS,DEC3_HEARD,ALL_CLIPS,MATCH,CERT,GAME})`;
  return runInNewContext(src) as {
    CLIPS: Record<string, { t: string; len: string; kind: string; skill?: string; flag?: string; req?: boolean }>;
    CTX: Record<string, { at: string; who: string; t: string }>;
    SUM: Record<string, { screen: string | null; said: string[]; asked: string[] }>;
    MODULES: { id: string; lessons: { c: string }[]; quiz: { p: string; o: string[]; a: number }[] }[];
    GRANT_LESSONS: { c: string }[];
    DEC3_LESSONS: { c: string; note: string; do: string; dont: string }[];
    DEC3_HEARD: string[];
    ALL_CLIPS: string[];
    MATCH: { s: string; a: string }[];
    CERT: { p: string; o: string[]; a: number }[];
    GAME: unknown[];
  };
}

test('required modules use only D clips and the Dec 3 clips, and cover D01 to D15', () => {
  const { CLIPS, MODULES, ALL_CLIPS } = loadContent();
  const lessonClips = MODULES.flatMap((m) => m.lessons.map((l) => l.c));
  for (const c of lessonClips) {
    assert.ok(/^D\d{2}$/.test(c) || DEC3_IDS.includes(c), `${c} is not a D clip or a Dec 3 clip`);
    assert.ok(CLIPS[c], `${c} missing from CLIPS`);
  }
  const library = ['D02', 'D03', 'D04', 'D05', 'D06', 'D07', 'D08', 'D09'];
  const required = new Set([...lessonClips, ...library]);
  for (const id of ['D01', ...NOV5_IDS, ...library]) assert.ok(required.has(id), `${id} is not required anywhere`);
  assert.deepEqual([...ALL_CLIPS], Object.keys(CLIPS).filter((c) => c.startsWith('D') || DEC3_IDS.includes(c)));
  assert.equal(ALL_CLIPS.length, 26);
});

test('the Grant call clips stay in the page as reference and are never required', () => {
  const { CLIPS, MODULES, GRANT_LESSONS, ALL_CLIPS } = loadContent();
  assert.equal(GRANT_LESSONS.length, 14);
  for (const l of GRANT_LESSONS) {
    assert.match(l.c, /^T\d{2}$/);
    assert.ok(CLIPS[l.c], `${l.c} missing from CLIPS`);
    assert.ok(!ALL_CLIPS.includes(l.c), `${l.c} counted as required`);
  }
  const text = JSON.stringify(MODULES);
  assert.ok(!/\bT(0\d|1[0-5])\b/.test(text), 'a required module mentions a Grant call clip');
  assert.ok(!/grant|kennedy/i.test(text), 'a required module names Grant');
});

test('every quiz, certification and match answer points at a real option and clip', () => {
  const { CLIPS, MODULES, CERT, MATCH } = loadContent();
  for (const m of MODULES) for (const q of m.quiz) assert.ok(q.a >= 0 && q.a < q.o.length, `${m.id}: ${q.p}`);
  for (const q of CERT) assert.ok(q.a >= 0 && q.a < q.o.length, q.p);
  for (const x of MATCH) assert.ok(CLIPS[x.a] && x.a.startsWith('D'), x.s);
  assert.ok(!CERT.some((q) => /\bT\d{2}\b|grant/i.test(q.p)), 'certification names a T clip or Grant');
});

test('required module copy carries no retired words, dashes or promises', () => {
  const { MODULES } = loadContent();
  const text = JSON.stringify(MODULES);
  assert.ok(!/\b(tool|agency|consultancy|AI-enhanced|founder-led|ROI|discount)\b|\u2014/i.test(text.replace(/Never discount\./g, '')), 'banned wording in module copy');
});

test('the Dec 3 clips T16 to T26 are required internal films with a lesson, a moment and a summary each', () => {
  const { CLIPS, CTX, SUM, DEC3_LESSONS, GRANT_LESSONS, ALL_CLIPS } = loadContent();
  assert.deepEqual([...DEC3_LESSONS.map((l) => l.c)], DEC3_IDS);
  for (const id of DEC3_IDS) {
    const c = CLIPS[id];
    assert.ok(c, `${id} missing from CLIPS`);
    assert.equal(c.kind, 'film', id);
    assert.ok(c.skill, `${id} has no skill`);
    assert.match(c.len, /^\d:\d{2}$/, `${id} length`);
    assert.ok(CTX[id] && CTX[id].t, `${id} missing from CTX`);
    assert.ok(SUM[id] && SUM[id].said.length > 0, `${id} missing from SUM`);
    assert.equal(c.req, true, `${id} not marked required`);
    assert.ok(ALL_CLIPS.includes(id), `${id} not counted as required`);
    assert.ok(!GRANT_LESSONS.some((l) => l.c === id), `${id} filed under the Grant call`);
    assert.equal(clipPath(id, A), `academy/videos/${id}.mp4`);
    assert.equal(clipAudience(id), 'internal');
    assert.equal(canViewClip('partner', id), false, `partner sees ${id}`);
    assert.equal(canViewClip('owner', id), true, `owner ${id}`);
  }
  assert.equal(CLIPS.T15.kind, 'film');
  assert.equal(Object.keys(CLIPS).filter((c) => c.startsWith('T')).length, 25);
});

test('Module 08 teaches the Dec 3 call in order and has a module check', () => {
  const { MODULES, DEC3_LESSONS } = loadContent();
  const m8 = MODULES.find((m) => m.id === 'm8');
  assert.ok(m8, 'Module 08 missing');
  assert.equal(MODULES[MODULES.length - 1], m8, 'Module 08 is not the last module');
  assert.deepEqual([...m8.lessons.map((l) => l.c)], DEC3_IDS);
  assert.equal(m8.lessons, DEC3_LESSONS);
  assert.ok(m8.quiz.length >= 5, 'Module 08 needs at least 5 questions');
  const text = JSON.stringify(m8);
  assert.ok(!/\b(he|she|his|her)\b/i.test(text), 'Module 08 copy guesses a pronoun');
});

test('the Dec 3 undocumented product claims in T25 carry a review flag', () => {
  const { CLIPS } = loadContent();
  assert.ok(CLIPS.T25.flag && CLIPS.T25.flag.length > 20);
});

test('the Dec 3 copy names no people, vendors or firms and carries no retired words or dashes', () => {
  const { CLIPS, CTX, SUM, DEC3_LESSONS, DEC3_HEARD } = loadContent();
  const text = JSON.stringify([DEC3_IDS.map((id) => [CLIPS[id], CTX[id], SUM[id]]), DEC3_LESSONS, DEC3_HEARD]);
  const banned = /\b(tool|tools|agency|consultancy|AI-enhanced|founder-led|ROI|discount|Andres|Stell|Mike|Bob|Brandon|Copilot|Revit|Veras|Chaos|ChatGPT|Gemini|OpenAI)\b|13\|7|\u2014/i;
  assert.ok(!banned.test(text), `banned wording: ${text.match(banned)?.[0]}`);
});
