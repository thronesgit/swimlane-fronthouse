const fs = require('node:fs'), path = require('node:path');
const { test, expect } = require('@playwright/test');
const { state, check } = require('./invariants');

const ids = (page, key) => page.locator(`[data-list="${key}"] .tk`).evaluateAll(a => a.map(e => +e.dataset.id));
const cards = async page => (await state(page)).groups[0].cards;
const stage = async (page, k) => (await cards(page)).find(c => c.k === k);
// the sidebar animation moves the canvas when the page opens, so wait until it stops
const still = page => page.waitForFunction(() => { const t = document.querySelector('#world').style.transform + document.querySelector('.tk').getBoundingClientRect().x; if (window._t !== t) { window._t = t; window._n = 0; } return ++window._n > 4; }, null, { polling: 100 });
let errors;
test.beforeEach(async ({ page }) => { errors = []; page.on('pageerror', e => errors.push(String(e))); await page.goto('/'); await page.waitForSelector('.tk'); await still(page); });
test.afterEach(() => expect(errors).toEqual([]));

async function drag(page, from, to, fx = .5, fy = .5) {
  const a = await page.locator(from).boundingBox(), b = await page.locator(to).boundingBox();
  const x = b.x + b.width * fx, y = b.y + b.height * fy;
  await page.mouse.move(a.x + a.width / 2, a.y + 8); await page.mouse.down();
  await page.mouse.move(x, y, { steps: 9 }); await page.mouse.move(x, y + 1); await page.mouse.up(); await page.waitForTimeout(250);
}

test('sample board is valid and holds only Marketing', async ({ page }) => {
  const S = await state(page); const { tasks } = check(S);
  expect(S.groups.map(g => g.name)).toEqual(['Marketing']);
  expect(S.groups[0].types).toHaveLength(10);
  expect(tasks.every(t => t.tn)).toBe(true);
});

test('drag: triage to queue, reorder, complete, undo, redo', async ({ page }) => {
  const before = check(await state(page)).ids, q = (await stage(page, 2)).id, t = (await stage(page, 1)).id, done = (await stage(page, 4)).id;
  const first = (await ids(page, t))[0], top = (await ids(page, q))[0];
  await drag(page, `#t${first}`, `#t${top}`, .5, .1);
  expect((await ids(page, q))[0]).toBe(first);
  await drag(page, `#t${first}`, `[data-c="${done}"]`, .5, .9);
  expect(await ids(page, done)).toContain(first);
  await page.keyboard.press('Control+z'); expect((await ids(page, q))[0]).toBe(first);
  await page.keyboard.press('Control+Shift+z'); expect(await ids(page, done)).toContain(first);
  expect(check(await state(page)).ids).toEqual(before);
});

test('left-drag selects; Space or Ctrl with drag moves the canvas', async ({ page }) => {
  const at = () => page.locator('#world').evaluate(e => e.style.transform);
  const sweep = async () => { await page.mouse.move(500, 700); await page.mouse.down(); await page.mouse.move(700, 500, { steps: 4 }); await page.mouse.up(); };
  const start = await at(); await sweep(); expect(await at()).toBe(start); expect(await page.locator('.tk.sel').count()).toBeGreaterThan(0);
  await page.keyboard.down('Space'); await sweep(); await page.keyboard.up('Space'); const p1 = await at(); expect(p1).not.toBe(start);
  await page.keyboard.down('Control'); await sweep(); await page.keyboard.up('Control'); expect(await at()).not.toBe(p1);
});

test('pod hours: people x 38.5 x 80%, with overload', async ({ page }) => {
  const meter = page.locator('[data-pod="p1"] .shr');
  await expect(meter).toContainText('of 61.6 h'); await expect(meter).toContainText('166%');
  await expect(page.locator('[data-pod="p1"] .cap')).toHaveText('Next week and later');
  await page.click('[data-pd="p1"]'); await expect(page.locator('#p-u')).toHaveCount(0);
  await page.fill('#p-p', 'Al, Bo, al '); await expect(page.locator('#p-c')).toHaveText('2 people × 38.5 h × 80% = 61.6 h available each week');
  await expect(page.locator('#p-w')).toHaveText('This pod uses the company values.');
  await page.click('#p-g'); await expect(page.locator('#h-by')).toHaveValue('co');
});

// a second department with the pod Duo (Al, Bo), and the shared pod Both (Cy)
async function policyBoard(page) {
  const press = s => page.locator(s).evaluate(e => e.click()); // the card can be outside the screen
  await page.click('#newg'); await page.fill('#g-n', 'Second'); await page.click('#dlg .go');
  await press('[data-np] >> nth=1'); await page.fill('#p-n', 'Duo'); await page.fill('#p-p', 'Al, Bo'); await page.click('#dlg .go');
  await press('[data-np] >> nth=0'); await page.fill('#p-n', 'Both'); await page.fill('#p-p', 'Cy'); await page.check('[name="p-t"][value="s"]'); await page.click('#dlg .go');
  const g2 = (await state(page)).groups[1].id;
  const tab = async () => { await page.click('#gear'); await page.click('[data-cx="hours"]'); };
  const bar = id => page.locator(`[data-pod="${id}"] .shr`).textContent();
  const row = n => page.locator('.hr:not(.hh):not(.pp)').filter({ hasText: n }).locator('.av');
  const save = async () => { await page.click('[data-hx="save"]'); await expect(page.locator('#h-m')).toHaveText('All changes are saved'); };
  await tab(); return { g2, tab, bar, row, save, press };
}

test('pod hours policy: nothing changes before Save, and a finer policy starts with the same hours', async ({ page }) => {
  const { g2, tab, bar, row, save } = await policyBoard(page), all = () => page.locator('.av').allTextContents();
  const start = await all(), saved = async () => JSON.stringify((await state(page)).cfg), cfg0 = await saved();
  await expect(page.locator('[data-hx="save"]')).toBeDisabled();
  await page.selectOption('#h-by', 'dep'); expect(await all()).toEqual(start); await expect(page.locator('#h-w')).toContainText('starts with the values that it uses now');
  await page.fill(`#h-hpp-${g2}`, '30'); await page.press(`#h-hpp-${g2}`, 'Tab'); await expect(page.locator(`#h-util-${g2}`)).toBeFocused();
  await expect(row('Duo')).toHaveText('61.6 h 48 h'); expect(await saved()).toBe(cfg0);
  // the draft stays when a person looks at a different tab or view
  await page.click('[data-cx="types"]'); await expect(page.locator('[data-cx="hours"]')).toContainText('Not saved');
  await page.click('nav a >> nth=0'); expect(await bar('p1')).toContain('of 61.6 h'); await tab();
  await expect(page.locator(`#h-hpp-${g2}`)).toHaveValue('30'); await save(); await expect(row('Duo')).toHaveText('48 h'); await expect(row('Both')).toHaveText('30.8 h');
  // undo changes drops the draft only
  await page.fill('#h-util-sh', '100'); await expect(row('Both')).toHaveText('30.8 h 38.5 h'); await page.click('[data-hx="un"]'); await expect(row('Both')).toHaveText('30.8 h');
  // a wrong number blocks Save
  await page.fill('#h-util-sh', '900'); await expect(page.locator('#h-m')).toHaveText('Use a number from 1 to 150'); await expect(page.locator('[data-hx="save"]')).toBeDisabled();
  await page.fill('#h-util-sh', '80'); await expect(page.locator('#h-m')).toHaveText('All changes are saved'); check(await state(page));
});

test('pod hours policy: a coarser policy warns about the loss, deletes the values, and undo brings them back', async ({ page }) => {
  const { g2, bar, row, save } = await policyBoard(page), warn = page.locator('#h-w');
  await page.selectOption('#h-by', 'pod'); await save();
  await page.selectOption('#h-by', 'dep'); await expect(warn).toHaveText('All values are the same, so you lose nothing.'); await page.click('[data-hx="un"]');
  await page.fill('#h-util-p1', '100'); await page.fill('#h-util-p2', '50'); await save();
  await page.selectOption('#h-by', 'dep'); await expect(warn).toContainText('2 pods lose their own values. After you save, each pod uses the values of its department.');
  await expect(page.locator('#h-m')).toHaveText('2 pods lose their own values'); await expect(row('Pod A').first()).toHaveText('77 h 61.6 h');
  await save(); let S = await state(page); expect(JSON.stringify(S.groups.map(g => g.cards.map(c => (c.pods || []).map(p => [p.hpp, p.util])))).match(/\d/)).toBeNull();
  await page.click('#undo'); await expect(page.locator('#h-by')).toHaveValue('pod'); await expect(page.locator('#h-util-p1')).toHaveValue('100');
  await page.selectOption('#h-by', 'dep'); await page.fill(`#h-hpp-${g2}`, '30'); await save();
  await page.selectOption('#h-by', 'co'); await expect(warn).toContainText('Second loses its own values. After you save, all pods use the company values.'); await save();
  // old values do not return
  await page.selectOption('#h-by', 'dep'); await expect(page.locator(`#h-hpp-${g2}`)).toHaveValue('38.5');
  S = await state(page); check(S); expect(S.groups.some(g => 'hpp' in g)).toBe(false);
});

test('personal hours: a contractor with 20 h keeps them with each policy', async ({ page }) => {
  const { tab, row, save, press } = await policyBoard(page), al = page.locator('[data-hp="al"]');
  await expect(al).toHaveAttribute('placeholder', '38.5'); await al.fill('20'); await expect(row('Duo')).toHaveText('61.6 h 46.8 h'); await save();
  for (const by of ['pod', 'dep', 'co']) { await page.selectOption('#h-by', by); await save(); await expect(row('Duo')).toHaveText('46.8 h'); await expect(al).toHaveValue('20'); }
  await page.click('nav a >> nth=0'); await expect(page.locator('[data-pod="p1"]')).toBeVisible(); // the board is drawn again first
  const duo = (await state(page)).groups[1].cards.find(c => c.k === 3).pods.find(p => p.name === 'Duo').id;
  await press(`[data-pd="${duo}"]`); await expect(page.locator('#p-c')).toHaveText('(1 × 20 h + 1 × 38.5 h) × 80% = 46.8 h available each week');
  // a person who leaves a pod keeps the hours; a person in two pods has a note
  await page.fill('#p-p', 'Bo, Cy'); await page.click('#dlg .go'); await tab();
  await expect(page.locator('.pp').filter({ hasText: 'Al' }).filter({ hasText: 'No pod' })).toHaveCount(1); await expect(al).toHaveValue('20');
  await expect(page.locator('.pp').filter({ hasText: 'Cy' })).toContainText('Hours count in full in each pod');
  await al.fill(''); await save(); await expect(al).toHaveCount(0); check(await state(page));
});

for (const own of [false, true]) test(`a version 8 board ${own ? 'with' : 'without'} pod values keeps its hours`, async ({ page }) => {
  await page.route('**/old', r => r.fulfill({ contentType: 'text/html', body: fs.readFileSync(path.join(__dirname, '../archive/v8-frozen-2026-12-15.html.txt'), 'utf8') }));
  await page.evaluate(() => localStorage.clear()); await page.goto('/old'); await page.waitForSelector('.tk');
  if (own) { await page.click('[data-pd="p1"]'); await page.fill('#p-h', '50'); await page.click('#dlg .go'); await page.click('[data-pd="p2"]'); await page.fill('#p-u', '90'); await page.click('#dlg .go'); }
  const bars = () => page.locator('.pod .shr').allTextContents(), old = await bars();
  await page.goto('/'); await page.waitForSelector('.tk'); expect(await bars()).toEqual(old);
  const S = await state(page); check(S); expect(S.cfg.by).toBe(own ? 'pod' : 'co');
});

test('project form: lead time warning, then a card with a workback schedule', async ({ page }) => {
  await page.click('[data-fill="a1"]');
  const soon = await page.evaluate(() => { const d = new Date(); d.setDate(d.getDate() + 2); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; });
  await page.fill('#f-due', soon); await expect(page.locator('#f-e')).toContainText('needs 10 working days');
  await page.fill('#f-name', 'A <b>test</b> page'); await page.fill('#f-who', 'Tester'); await page.fill('#f-act', 'Test'); await page.click('#dlg .go');
  const t = (await stage(page, 1)).l[0]; expect(t).toMatchObject({ name: 'A <b>test</b> page', kind: 'p', tn: 'Landing page' }); expect(t.steps).toHaveLength(5);
  await expect(page.locator(`#t${t.id} strong`)).toHaveText('A <b>test</b> page'); await expect(page.locator(`#t${t.id} .late`)).toHaveCount(1);
  await page.click(`#t${t.id}`); await expect(page.locator('.sch .wf > div')).toHaveCount(5); await expect(page.locator('.sch')).toContainText('This project is late');
});

test('work type editor: draft, checks, publish, and old cards keep their steps', async ({ page }) => {
  await page.click('#gear'); await page.click('[data-cn="p"]'); await page.click('[data-ce="pub"]');
  await expect(page.locator('#w-m')).toHaveText('Give this work type a name.');
  await page.fill('#w-n', 'Webinar'); await page.fill('#s-h0', '2'); await page.fill('#s-n1', 'Slides'); await page.fill('#s-h1', '6'); await page.fill('#s-d1', '3');
  await page.click('[data-ce="pub"]'); await expect(page.locator('#toast')).toContainText('Webinar is on the project form');
  await page.click('[data-ct="email"]'); await page.fill('#s-h1', '50'); await page.click('[data-ce="save"]');
  const { tasks } = check(await state(page));
  for (const t of tasks.filter(t => t.type === 'email')) expect(t.steps.reduce((a, x) => a + x.h, 0)).toBe(16);
  await page.click('nav a >> nth=0'); await page.click('[data-fill="a1"]');
  await expect(page.locator('#f-type')).toContainText('Webinar'); await expect(page.locator('#f-type')).not.toContainText('Something else');
});

test('connections: the last input of a card cannot be removed', async ({ page }) => {
  await page.click('[data-add="g1"][data-k="1"]'); await page.click('#dlg .go'); await page.waitForTimeout(200); check(await state(page));
  const b = (await cards(page)).find(c => c.name === 'Triage B'); const form = (await cards(page)).find(c => c.to === b.id);
  await page.keyboard.press('1'); await page.locator(`[data-edit="${form.id}"]`).click(); await expect(page.locator('#ex')).toBeDisabled();
});

test('random edits never break the rules', async ({ page }) => {
  let seed = 7; const rnd = n => (seed = (seed * 1103515245 + 12345) % 2147483648) % n;
  await page.click('#newg'); await page.fill('#g-n', 'Second'); await page.click('#dlg .go');
  for (let i = 0; i < 60; i++) {
    await page.waitForTimeout(40);
    const kind = ['pd', 'pd', 'np', 'edit', 'grp', 'add', 'add', 'move', 'move'][rnd(9)];
    const el = page.locator(kind === 'move' ? '.tk' : `[data-${kind}]`); await el.nth(rnd(await el.count())).evaluate(e => e.click());
    if (kind === 'move') { const v = await page.locator('#mv option').evaluateAll(a => a.map(o => o.value)); await page.selectOption('#mv', v[rnd(v.length)]); await page.click('#tg'); }
    else if (kind === 'pd' || kind === 'np') {
      if (await page.locator('#px:enabled').count() && rnd(3) === 0) await page.click('#px');
      else {
        const r = page.locator('[name="p-t"]:enabled'); await r.nth(rnd(await r.count())).check();
        if (await page.locator('[name="p-t"][value="s"]').isChecked()) await page.click('#pe');
        await page.click('#dlg .go'); if (await page.locator('#dlg[open]').count()) await page.keyboard.press('Escape');
      }
    }
    else if (kind === 'edit' && await page.locator('#ex:enabled').count() && rnd(2)) await page.click('#ex');
    else await page.click('#dlg .go');
    check(await state(page));
  }
});

test('version 9 boards lose only the values that were not active', async ({ page }) => {
  await page.evaluate(() => { const k = 'intake-board-1', S = JSON.parse(localStorage.getItem(k)), pods = S.groups[0].cards.find(c => c.k === 3).pods; S.v = 9; delete S.people; S.cfg.by = 'dep'; S.cfg.sh = { hpp: 38.5, util: 80 }; Object.assign(S.groups[0], { hpp: 30, util: 100 }); Object.assign(pods[0], { hpp: 10, util: 10 }); localStorage.setItem(k, JSON.stringify(S)); });
  await page.reload(); await page.waitForSelector('.tk'); await expect(page.locator('[data-pod="p1"] .shr')).toContainText('of 60 h');
  const S = await state(page); check(S); expect(S.groups[0]).toMatchObject({ hpp: 30, util: 100 }); expect(S.groups[0].cards.find(c => c.k === 3).pods[0].hpp).toBeUndefined();
});

// The archive files are .html.txt so that they cannot run on the live site and overwrite a board. The test serves them as pages.
for (const v of [4, 5, 6, 7, 9]) test(`boards saved by version ${v} still open`, async ({ page }) => {
  await page.route('**/old', r => r.fulfill({ contentType: 'text/html', body: fs.readFileSync(path.join(__dirname, `../archive/v${v}.html.txt`), 'utf8') }));
  await page.evaluate(() => localStorage.clear()); await page.goto('/old'); await page.waitForSelector('[data-fill="a1"]');
  await page.click('[data-fill="a1"]'); await page.fill('#f-name', 'Typed by a person'); await page.fill('#f-who', 'Me'); await page.fill('#f-act', 'x'); await page.click('#dlg .go');
  expect((await state(page)).v).toBe(v);
  await page.goto('/'); await page.waitForSelector('.tk');
  expect(check(await state(page)).tasks.some(t => t.name === 'Typed by a person')).toBe(true);
});

test('reset page loads the sample again', async ({ page }) => {
  await page.click('#newg'); await page.fill('#g-n', 'Temp'); await page.click('#dlg .go'); expect((await state(page)).groups).toHaveLength(2);
  await page.goto('/reset'); await page.click('#go'); await page.waitForSelector('.tk'); expect((await state(page)).groups).toHaveLength(1);
});
