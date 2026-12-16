// The rules that the saved state must always obey. See docs/02-product-model.md.
const assert = require('node:assert');
const KEY = 'intake-board-1';
const state = page => page.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);

function check(S) {
  assert.equal(S.v, 8, 'state version');
  const all = S.groups.flatMap(g => g.cards.map(c => [g, c]));
  const byId = new Map(all.map(([g, c]) => [c.id, [g, c]]));
  assert.equal(byId.size, all.length, 'card ids are unique');
  const refs = {}, tasks = [], pods = new Set();
  for (const g of S.groups) {
    assert.deepEqual([...new Set(g.cards.map(c => c.k))].sort(), [0, 1, 2, 3, 4], `${g.name}: one card or more in each stage`);
    assert.equal(g.cards.filter(c => c.k === 4).length, 1, `${g.name}: exactly one Completed card`);
    assert.ok(Array.isArray(g.types), `${g.name}: has a work type catalog`);
    for (const c of g.cards) {
      if (c.k < 4) { const [tg, t] = byId.get(c.to) || []; assert.ok(t && t.k === c.k + 1 && tg === g, `${c.name}: one exit, to the next stage, in the same group`); }
      if (c.k > 0) assert.ok(g.cards.some(x => x.to === c.id), `${c.name}: has an input`);
      tasks.push(...(c.l || []));
      if (c.k === 3) {
        assert.ok(c.pods.length, `${c.name}: has a pod`);
        for (const p of c.pods) {
          assert.ok(!pods.has(p.id)); pods.add(p.id);
          if (p.ref) (refs[p.ref] = refs[p.ref] || []).push(g.id);
          else { tasks.push(...p.l); assert.ok(p.l.every(t => !('use' in t)), 'tasks in an owned pod have no "use"'); }
        }
      }
    }
  }
  for (const s of S.shared) {
    const r = refs[s.id] || [];
    assert.ok(r.length >= 2 && new Set(r).size === r.length, `${s.name}: shared by two groups or more`);
    assert.deepEqual(Object.keys(s.shares).sort(), [...r].sort());
    assert.equal(Object.values(s.shares).reduce((a, b) => a + b, 0), 100, `${s.name}: shares add up to 100`);
    assert.ok(s.l.every(t => r.includes(t.use)));
    tasks.push(...s.l);
  }
  const ids = tasks.map(t => t.id).sort((a, b) => a - b);
  assert.equal(new Set(ids).size, ids.length, 'no task exists two times');
  return { ids, tasks };
}
module.exports = { KEY, state, check };
