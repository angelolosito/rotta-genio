import assert from 'node:assert/strict';
import * as X from '../js/logica.js';
import { ARG, CODE } from '../dati/materie.js';
import { DOMANDE } from '../dati/domande.js';
import { CARTE } from '../dati/carte.js';
import { LEZIONI } from '../dati/lezioni.js';
let n = 0; const prova = (t, f) => { f(); n++; };
const lun = '2026-12-28', tests = (S) => { S.test = { mat: 1, ele: 1, ing: 1 }; return S; };
prova('contenuti coerenti', () => {
  assert.equal(new Set(DOMANDE.map((d) => d.id)).size, DOMANDE.length);
  for (const d of DOMANDE) { assert.ok(ARG[d.arg], d.id); assert.equal(new Set(d.opz).size, 4, d.id); assert.ok(d.spieg && d.fonte, d.id); }
  for (const c of CARTE) assert.ok(ARG[c.arg] && c.f && c.r, c.id);
  for (const a of Object.values(ARG)) if (a.sess) assert.equal(a.punti.length >= 3, true, a.id);
  for (const id in LEZIONI) { assert.ok(ARG[id]); assert.ok(DOMANDE.filter((d) => d.arg === id).length >= 5, id); }
  const t = (m) => DOMANDE.filter((d) => d.test && ARG[d.arg].mat === m).length;
  assert.deepEqual([t('mat'), t('ele'), t('ing')], [20, 20, 40]);
});
prova('calcoli nelle domande', () => {
  const q = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ${b}`);
  q((-2) ** 3 * (-2) ** 2, -32); for (const x of [2, -.5]) q(2 * x * x - 3 * x - 2, 0); q(Math.sqrt(50) - Math.sqrt(8), 3 * Math.SQRT2);
  q(Math.sqrt(25 + 64 - 80 * Math.cos(Math.PI / 3)), 7); q(4 / 3 * 27, 36); q(3 * 8e7 * 1e-4 / 2 * 1.25, 15e3); q(Math.sqrt(250e-9 / 100e-12), 50);
  for (const x of [1, 2, -3]) q(x ** 3 - 7 * x + 6, 0); q(Math.log(8) / Math.log(4), 1.5); q(8 - 4 + 1, 5); q(10 * Math.log10(100), 20);
  assert.equal((10 * Math.log10(4 * Math.PI * .05 / .0009)).toFixed(1), '28.4'); q(1 - 144 / 169, 25 / 169);
});
prova('i primi tre giorni sono i test, la domenica è libera', () => {
  const S = X.nuovoStato(lun); assert.equal(X.pianoOggi(S, lun).quale, 'mat'); S.test.mat = 1; assert.equal(X.pianoOggi(S, X.piu(lun, 1)).quale, 'ele');
  assert.equal(X.pianoOggi(S, '2027-01-03').tipo, 'libero');
});
prova('saltare giorni non crea arretrati', () => {
  const S = tests(X.nuovoStato(lun)); const a = X.pianoOggi(S, '2027-01-04'), b = X.pianoOggi(S, '2027-01-08');
  assert.equal(a.arg, 'alg-1'); assert.equal(b.arg, 'alg-1');
});
prova('18 mesi: durata, copertura e tetto delle carte', () => {
  const S = tests(X.nuovoStato(lun)); let salti = 0;
  for (let g = lun, i = 0; g < S.imp.scritta; g = X.piu(g, 1), i++) {
    const p = X.pianoOggi(S, g); if (p.tipo === 'libero') continue; if (i % 5 === 0) { salti++; continue; }
    assert.ok(p.passi.reduce((s, x) => s + x.min, 0) <= 30, g + JSON.stringify(p.passi));
    const c = X.carteOggi(S, g); assert.ok(c.length <= 15); for (const id of c) X.valuta(S, id, 2, g); assert.equal((S.ripassi[g] || 0) <= 15, true);
    X.chiudi(S, p, g, 30, 'giusta', '', { ok: 3, tot: 3 });
  }
  assert.ok(salti > 90); for (const m of ['mat', 'ele']) assert.equal(X.avanzamento(S, m), 1);
  assert.equal(X.fase(S, X.piu(S.imp.scritta, -5)), 4);
});
prova('intervalli delle carte', () => {
  const S = X.nuovoStato(lun); S.carte.x = { p: 0, d: lun }; let g = lun; const v = [];
  for (let i = 0; i < 6; i++) { X.valuta(S, 'x', 2, g); v.push(X.giorni(g, S.carte.x.d)); g = S.carte.x.d; } assert.deepEqual(v, [1, 3, 7, 16, 35, 35]);
  X.valuta(S, 'x', 0, g); assert.equal(X.giorni(g, S.carte.x.d), 1);
});
prova('punteggio inglese', () => {
  const ids = [...Array(40).keys()], r = (g, e) => Object.fromEntries(ids.map((i) => [i, i < g ? 0 : i < g + e ? 1 : null]));
  assert.equal(X.punteggioInglese(ids, r(40, 0)).voto, 30); const p = X.punteggioInglese(ids, r(26, 10)); assert.deepEqual([p.voto, p.omesse, p.superata], [18, 4, true]);
  assert.deepEqual([17.9, 18, 19, 29, 30].map(X.incremento), [0, 9, 9, 15, 15]);
});
prova('backup', () => { const S = tests(X.nuovoStato(lun)); S.mie.push({ id: 'mia-1', f: 'a', r: 'b' }); assert.deepEqual(X.leggiBackup(JSON.stringify(S)), S); for (const t of ['', '{}', '{"app":"rotta-genio"}', JSON.stringify({ ...S, schema_version: 9 })]) assert.throws(() => X.leggiBackup(t)); });
prova('ora legale', () => { assert.equal(X.piu('2027-03-27', 1), '2027-03-28'); assert.equal(X.giorni('2027-03-27', '2027-03-29'), 2); });
console.log(`${n} prove superate, ${DOMANDE.length} domande, ${CARTE.length} carte, ${Object.values(CODE).flat().length} argomenti`);
