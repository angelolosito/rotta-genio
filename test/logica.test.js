import assert from 'node:assert/strict';
import * as X from '../js/logica.js';
import { ARG, CODE } from '../dati/materie.js';
import { DOMANDE } from '../dati/domande.js';
import { CARTE } from '../dati/carte.js';
import { LEZIONI } from '../dati/lezioni.js';
import { LIBRI } from '../dati/libri.js';
import { GUIDE } from '../dati/guide.js';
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
prova('guide: una parte per sessione, domande sufficienti, HTML bilanciato', () => {
  for (const [id, g] of Object.entries(GUIDE)) { assert.equal(g.parti.length, ARG[id].sess, id); assert.ok(DOMANDE.filter((d) => d.arg === id).length >= 5, id); assert.ok(g.fonti.length || LIBRI[id]); for (const p of g.parti) for (const t of ['p', 'ul', 'ol', 'li', 'details', 'div', 'table', 'svg', 'g', 'b', 'h3']) assert.equal((p.html.match(new RegExp(`<${t}[ >]`, 'g')) || []).length, (p.html.match(new RegExp(`</${t}>`, 'g')) || []).length, `${id} ${p.t} ${t}`); }
});
prova('riferimenti ai libri', () => { for (const id in LIBRI) assert.ok(ARG[id], id); });
prova('calcoli nelle guide', () => {
  const v = (a, b, t = 1e-9) => assert.ok(Math.abs(a - b) <= t, `${a} ${b}`), pi2 = 2 * Math.PI;
  for (const x of [-3, .5, 2, 7]) {
    v((3*x-2)*(x*x-x+4), 3*x**3-5*x*x+14*x-8, 1e-6); v(2*(x-3)-(x+1)*(x-2), -x*x+3*x-4); v((2*x-1)*(x+3)-x*(x-4), x*x+9*x-3); v((x-2)*(3*x*x+4*x+9)+13, 3*x**3-2*x*x+x-5, 1e-6);
    v((x+1)*(x+3)*(x-2), x**3+2*x*x-5*x-6, 1e-6); v((x-2)*(2*x*x-x-1)+1, 2*x**3-5*x*x+x+3, 1e-6); v((x-1)*(x**3+x*x-4*x-4), x**4-5*x*x+4, 1e-6); v((x+3)*(2*x-1), 2*x*x+5*x-3); v((x+2)*(x-3)*(x+3), x**3+2*x*x-9*x-18, 1e-6); v((x-3)*(x-2)*(x+2), x**3-3*x*x-4*x+12, 1e-6);
  }
  for (const x of [-3.5, .5, 5]) { v(3/(x-2)-2*x/(x*x-4), (x+6)/(x*x-4)); v((1+1/x)/(1-1/x**2), x/(x-1)); v(2/(x-1)+3/(x+1), (5*x-1)/(x*x-1)); v(1/(x-1)-2/(x*x-1), 1/(x+1)); v((4-x)/(x*x-16), -1/(x+4)); v((x*x-1)/(2*x)*4*x*x/(x+1), 2*x*(x-1)); }
  const f0 = (L, C) => 1/(pi2*Math.sqrt(L*C)); v(f0(1e-6,1e-10)/1e6, 15.9, .02); v(f0(1e-4,253e-12)/1e6, 1, .002); v(1/((pi2*1e7)**2*2e-6)*1e12, 127, .5); v(Math.sqrt(300e-9/53.3e-12), 75, .05); v(1/Math.sqrt(250e-9*100e-12), 2e8, 1); v(pi2*400*.01, 25.1, .05); v(1/(pi2*1e8*1e-10), 15.9, .02); v(1.5e8/2.4e9, .0625); v((13-1)/2-(13+2)/3, 1); v((2.6+3)/4, (5.2-1)/3);
});
prova('calcoli del blocco 2', () => {
  const v = (a, b, t = 1e-9) => assert.ok(Math.abs(a - b) <= t, `${a} ${b}`), pi2 = 2 * Math.PI, fs = 1/(pi2*Math.sqrt(1e-2*25.3e-15));
  v(fs/1e7, 1, .001); v(pi2*fs*1e-2/25, 25000, 200); v(fs*(Math.sqrt(1+25.3e-15/5e-12)-1)/1e3, 25.3, .1); v(25e3*4720, 118e6); v(125.5e6/25e3, 5020); v(120e6*5e-6, 600, 1e-6);
  v(20*Math.log10(50), 34, .03); v(10**3.3, 2000, 6); v(10/.7, 14.3, .02); v(Math.PI/4, .785, .001); v(50/.785, 63.7, .01);
  v(Math.sqrt(2*1.602e-19/9.109e-31)/1e5, 5.93, .005); v(5e4*2e-6*500, 50);
  v((5-.7)/430, .01); v((12-5.1)/230, .03, 1e-9); v(12*102/332, 3.7, .02); v((28-2)/.02, 1300, 1e-6); v(16/.05, 320, 1e-6); v((5-.7)/.005, 860, 1e-6); v(.003/.026*2000, 230, 1); v(1.5/230*1000, 6.5, .03); v(3/3.02, .993, .001);
  v(1e-9*9*1e8, .9); v(1e-9*2.25*1e8, .225); v(.02*25, .5);
  const z = (p, ...r) => r.forEach((x) => v(p(x), 0, 1e-9));
  z((x) => 3*x*x-8*x+4, 2, 2/3); z((x) => 6*x*x-x-1, .5, -1/3); z((x) => 2*x*x-5*x+2, .5, 2); z((x) => x*x-x-6, 3, -2); v(1/3+1/6, .5); z((I) => (10-2*I)*I-12, 2, 3); z((x) => 4*x**4-5*x*x+1, 1, -1, .5, -.5); z((x) => x**4-13*x*x+36, 2, 3, -2, -3); z((x) => x**3-2*x*x-5*x+6, 1, 3, -2); z((x) => x**6-9*x**3+8, 1, 2); z((x) => x**6+7*x**3-8, 1, -2); z((x) => x**3-3*x+2, 1, -2); z((x) => 2*x**3-3*x*x-3*x+2, -1, 2, .5); z((x) => x**3+x*x-4*x-4, -1, 2, -2);
  const eq = (f, g) => { for (let x = -6.05; x < 8; x += .1) assert.equal(f(x), g(x), String(x)); };
  eq((x) => (x*x-4)/(x-1) >= 0, (x) => (x >= -2 && x < 1) || x >= 2); eq((x) => (x-5)/(x*x-9) < 0, (x) => x < -3 || (x > 3 && x < 5)); eq((x) => (x-1)*(x-3)*(x+2) > 0, (x) => (x > -2 && x < 1) || x > 3); eq((x) => x**3-x <= 0, (x) => x <= -1 || (x >= 0 && x <= 1)); eq((x) => x**4-5*x*x+4 < 0, (x) => (x > -2 && x < -1) || (x > 1 && x < 2)); eq((x) => -x*x+2*x+8 >= 0, (x) => x >= -2 && x <= 4);
});
prova('calendario completo', () => { const S = X.nuovoStato(lun), c = X.calendario(S, lun), a = c.voci.filter((x) => x.arg); assert.equal(new Set(a.map((x) => x.arg)).size, Object.values(ARG).filter((x) => x.sess).length); assert.ok(c.finito < S.imp.scritta); assert.deepEqual(S.arg, {}); console.log('programma finito il', c.finito, '; senza guida da:', ...['mat', 'ele'].map((m) => m + ' ' + a.find((x) => ARG[x.arg].mat === m && !GUIDE[x.arg]).d)); });
prova('sessioni corte', () => { const S = tests(X.nuovoStato(lun)); S.imp.minuti = 15; S.carte['alg-1.1'] = { p: 0, d: lun }; for (let i = 0; i < 5; i++) assert.ok(X.pianoOggi(S, X.piu(lun, i)).passi.reduce((s, x) => s + x.min, 0) <= 15); });
prova('punteggio inglese', () => {
  const ids = [...Array(40).keys()], r = (g, e) => Object.fromEntries(ids.map((i) => [i, i < g ? 0 : i < g + e ? 1 : null]));
  assert.equal(X.punteggioInglese(ids, r(40, 0)).voto, 30); const p = X.punteggioInglese(ids, r(26, 10)); assert.deepEqual([p.voto, p.omesse, p.superata], [18, 4, true]);
  assert.deepEqual([17.9, 18, 19, 29, 30].map(X.incremento), [0, 9, 9, 15, 15]);
});
prova('backup', () => { const S = tests(X.nuovoStato(lun)); S.mie.push({ id: 'mia-1', f: 'a', r: 'b' }); assert.deepEqual(X.leggiBackup(JSON.stringify(S)), S); for (const t of ['', '{}', '{"app":"rotta-genio"}', JSON.stringify({ ...S, schema_version: 9 })]) assert.throws(() => X.leggiBackup(t)); });
prova('ora legale', () => { assert.equal(X.piu('2027-03-27', 1), '2027-03-28'); assert.equal(X.giorni('2027-03-27', '2027-03-29'), 2); });
console.log(`${n} prove superate, ${DOMANDE.length} domande, ${CARTE.length} carte, ${Object.values(CODE).flat().length} argomenti`);
