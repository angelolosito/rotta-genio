// Regole dell'app, senza interfaccia: si provano con "npm test".
import { ARG, CODE } from '../dati/materie.js';
import { DOMANDE, DOM } from '../dati/domande.js';
import { CARTE } from '../dati/carte.js';
import { LEZIONI } from '../dati/lezioni.js';
import { GUIDE } from '../dati/guide.js';

export const SCHEMA = 1, INTERVALLI = [1, 3, 7, 16, 35], MAX_CARTE = 15;
export const FASI = [['Partenza', 0], ['Fondamenti', .02], ['Tecnica', .31], ['Consolidamento', .64], ['Pre-bando', .86]];
export const TEST = { mat: 'Matematica', ele: 'Elettronica', ing: 'Inglese' };

export const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const data = (s) => { const [a, m, g] = s.split('-').map(Number); return new Date(a, m - 1, g, 12); };
export const piu = (s, n) => { const d = data(s); d.setDate(d.getDate() + n); return iso(d); };
export const giorni = (a, b) => Math.round((data(b) - data(a)) / 864e5);
export const giornoSett = (s) => data(s).getDay() || 7; // 1 = lunedì
export const lunedi = (s) => piu(s, 1 - giornoSett(s));

export const nuovoStato = (oggi) => ({
  app: 'rotta-genio', schema_version: SCHEMA, inizio: oggi,
  imp: { minuti: 30, liberi: [7], leggeri: [6], scritta: '2028-06-15', anzianita: '' },
  test: {}, arg: {}, dom: {}, carte: {}, mie: [], ripassi: {}, sessioni: [], prove: [], corrente: null, backup: null,
});

// ---- fase e giorno
export function fase(S, oggi) {
  if (Object.keys(TEST).some((k) => !S.test[k])) return 0;
  const f = giorni(S.inizio, oggi) / Math.max(1, giorni(S.inizio, S.imp.scritta));
  let i = 1; while (i < 4 && f >= FASI[i + 1][1]) i++;
  return i;
}
export const tipoGiorno = (S, oggi) => { const g = giornoSett(oggi); return S.imp.liberi.includes(g) ? 'libero' : S.imp.leggeri.includes(g) ? 'leggero' : 'studio'; };
const SCHEMI = [null, ['mat', 'ele', 'mat', 'ele', 'mat'], ['ele', 'ele', 'mat', 'ele', 'ele'], ['ele', 'mat', 'ele', 'mat', 'ele'], ['ele', 'mat', 'ele', 'ele', 'mat']];

// ---- argomenti
export const fatte = (S, id) => S.arg[id]?.n || 0;
export function statoArg(S, id) {
  const a = ARG[id], n = fatte(S, id);
  if (!a.sess) { const v = DOMANDE.filter((d) => d.arg === id && S.dom[d.id]); return !v.length ? 'fare' : v.length >= 6 && v.every((d) => S.dom[d.id].bene) ? 'ok' : 'corso'; }
  return n === 0 ? 'fare' : n < a.sess || S.arg[id].debole ? 'corso' : 'ok';
}
// Il piano è una coda, non un calendario: chi salta un giorno ritrova la stessa sessione.
export function prossimoArg(S, mat) {
  const aperto = CODE[mat].find((id) => fatte(S, id) < ARG[id].sess);
  if (aperto) return aperto;
  const eta = (id) => (S.arg[id].debole ? '0' : '1') + (S.arg[id].ultimo || '');
  return [...CODE[mat]].sort((a, b) => eta(a).localeCompare(eta(b)))[0];
}

export function pianoOggi(S, oggi, extra = 0) {
  const tipo = tipoGiorno(S, oggi), M = S.imp.minuti;
  if (tipo === 'libero' && !extra) return { tipo: 'libero' };
  const quale = Object.keys(TEST).find((k) => !S.test[k]);
  if (quale) return { tipo: 'test', quale, titolo: `Test d'ingresso: ${TEST[quale].toLowerCase()}`, obiettivo: quale === 'ing' ? '40 domande in 20 minuti, come alla prova vera.' : '20 domande senza tempo, per capire da dove parti.', passi: [{ k: 'test', min: quale === 'ing' ? 20 : 25 }] };
  const carte = carteOggi(S, oggi).length ? [{ k: 'carte', min: 5 }] : [];
  if (tipo === 'leggero' && !extra) return { tipo, titolo: 'Giorno leggero', obiettivo: 'Ripassa le carte e fai 10 domande di inglese.', passi: [...carte, { k: 'inglese', n: 10, min: 10 }] };
  const giorniStudio = [1, 2, 3, 4, 5, 6, 7].filter((g) => !S.imp.liberi.includes(g) && !S.imp.leggeri.includes(g));
  const pos = Math.max(0, giorniStudio.indexOf(giornoSett(oggi))) + extra;
  const mat = SCHEMI[fase(S, oggi)][pos % 5], arg = prossimoArg(S, mat), a = ARG[arg], n = fatte(S, arg);
  const g = GUIDE[arg], corto = M <= 20, tema = g && mat === 'ele' && n === g.parti.length - 1;
  const ing = !corto && !tema && (pos % 5 === 1 || pos % 5 === 3) ? [{ k: 'inglese', n: 4, min: 5 }] : [];
  if (corto && carte.length) carte[0].min = 3;
  const coda = [...(tema && !corto ? [{ k: 'scaletta', min: 6 }] : []), ...ing, { k: 'verifica', min: 3 }];
  const resto = Math.max(8, M - [...carte, ...coda].reduce((s, p) => s + p.min, 0));
  const banca = DOMANDE.filter((d) => d.arg === arg).length;
  let k, ob;
  if (g && n < g.parti.length) [k, ob] = ['lezione', `parte ${n + 1} di ${g.parti.length}: ${g.parti[n].t[0].toLowerCase()}${g.parti[n].t.slice(1)}`];
  else if (n === 0) [k, ob] = LEZIONI[arg] ? ['lezione', 'leggi la lezione breve'] : ['guida', 'studia i tre punti chiave sul tuo testo'];
  else if (mat === 'ele' && n === a.sess - 1 && n >= 1) [k, ob] = ['scaletta', 'scrivi una scaletta da tema'];
  else if (banca >= 5) [k, ob] = ['esercizi', 'allenati con le domande'];
  else [k, ob] = ['pratica', mat === 'mat' ? 'svolgi 5 esercizi dal tuo testo' : 'riassumi con parole tue'];
  return { tipo: 'studio', arg, n, titolo: a.nome, obiettivo: `${ob[0].toUpperCase()}${ob.slice(1)}.`, passi: [...carte, { k, min: resto }, ...coda] };
}

// ---- piano completo: simula le sessioni da oggi alla scritta e dice quando arriva ogni argomento
export function calendario(S, oggi) {
  const P = { ...S, test: { ...S.test }, arg: structuredClone(S.arg), carte: {}, ripassi: {}, corrente: null }, voci = [], visti = new Set();
  let finito = null;
  for (let g = S.sessioni.some((s) => s.data === oggi) ? piu(oggi, 1) : oggi; g < S.imp.scritta; g = piu(g, 1)) {
    if (['mat', 'ele'].every((m) => CODE[m].every((i) => fatte(P, i) >= ARG[i].sess))) { finito = g; break; }
    const p = pianoOggi(P, g);
    if (p.tipo === 'test') { P.test[p.quale] = 1; voci.push({ d: g, t: p.titolo }); }
    if (p.tipo !== 'studio') continue;
    if (!visti.has(p.arg)) { visti.add(p.arg); voci.push({ d: g, arg: p.arg }); }
    (P.arg[p.arg] ||= { n: 0 }).n++; P.arg[p.arg].ultimo = g;
  }
  return { voci, finito };
}

// ---- domande: prima le sbagliate, poi le mai viste, poi le più vecchie
export function scegli(S, filtro, n, escluse = []) {
  const peso = (d) => { const r = S.dom[d.id]; return !r ? '1' : (r.bene ? '2' : '0') + r.quando; };
  return DOMANDE.filter((d) => filtro(d) && !escluse.includes(d.id)).map((d) => [peso(d), Math.random(), d.id]).sort((a, b) => a[0].localeCompare(b[0]) || a[1] - b[1]).slice(0, n).map((x) => x[2]);
}
export const mescola = (n) => { const v = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [v[i], v[j]] = [v[j], v[i]]; } return v; };
// risposte: { id: indice originale dell'opzione (0 = giusta), oppure null se omessa }
export function registraQuiz(S, ids, risposte, oggi) {
  let nuove = 0;
  for (const id of ids) {
    const r = risposte[id]; if (r === undefined) continue;
    const x = S.dom[id] ||= { v: 0, e: 0 }; x.v++; x.bene = r === 0; x.quando = oggi; if (r !== 0) x.e++;
    if (r !== 0 && !S.carte['q:' + id] && nuove < 5) { S.carte['q:' + id] = { p: 0, d: piu(oggi, 1) }; nuove++; }
  }
}
export function punteggioInglese(ids, risposte) {
  let g = 0, e = 0;
  for (const id of ids) { const r = risposte[id]; if (r === 0) g++; else if (r !== undefined && r !== null) e++; }
  const voto = Math.max(0, Math.round((g * .75 - e * .15) * 100) / 100);
  return { giuste: g, errate: e, omesse: ids.length - g - e, voto, superata: voto >= 18, incremento: incremento(voto) };
}
// Dal bando conosciamo solo gli estremi: 9 per 18-19 e 15 per 29-30. In mezzo è una stima lineare.
export const incremento = (v) => v < 18 ? 0 : v >= 29 ? 15 : v < 20 ? 9 : Math.round((9 + (v - 19) * .6) * 10) / 10;

// ---- flashcard
export function carta(S, id) {
  if (id.startsWith('q:')) { const d = DOM[id.slice(2)]; return d && { id, arg: d.arg, f: d.testo, r: `${d.opz[0]}. ${d.spieg}` }; }
  return CARTE.find((c) => c.id === id) || S.mie.find((c) => c.id === id);
}
export const attiva = (S, arg, oggi) => { let n = 0; for (const c of CARTE) if (c.arg === arg && !S.carte[c.id]) { S.carte[c.id] = { p: 0, d: oggi }; n++; } return n; };
export function carteOggi(S, oggi) {
  const posto = MAX_CARTE - (S.ripassi[oggi] || 0);
  return Object.entries(S.carte).filter(([id, c]) => c.d <= oggi && carta(S, id)).sort((a, b) => a[1].d.localeCompare(b[1].d)).slice(0, Math.max(0, posto)).map(([id]) => id);
}
export function valuta(S, id, voto, oggi) { // 0 difficile, 1 medio, 2 facile
  const c = S.carte[id];
  if (voto === 0) c.p = 0;
  c.d = piu(oggi, INTERVALLI[Math.min(c.p, 4)]);
  if (voto === 2) c.p = Math.min(4, c.p + 1);
  S.ripassi[oggi] = (S.ripassi[oggi] || 0) + 1;
}

// ---- chiusura sessione
export function chiudi(S, piano, oggi, minuti, esito, nota, verifica) {
  if (piano.arg) {
    const a = S.arg[piano.arg] ||= { n: 0 };
    a.n++; a.ultimo = oggi; a.debole = esito === 'difficile' || (verifica && verifica.tot > 0 && verifica.ok / verifica.tot < .6) || false;
    attiva(S, piano.arg, piu(oggi, 1));
  }
  S.sessioni.push({ data: oggi, minuti, arg: piano.arg || null, titolo: piano.titolo, obiettivo: piano.obiettivo, esito, nota, verifica: verifica || null });
  S.corrente = null;
}
export const settimana = (S, oggi) => { const l = lunedi(oggi); return [0, 1, 2, 3, 4, 5, 6].map((i) => { const d = piu(l, i); return { d, fatto: S.sessioni.some((s) => s.data === d), tipo: tipoGiorno(S, d) }; }); };
export const avanzamento = (S, mat) => { const v = CODE[mat], tot = v.reduce((s, i) => s + ARG[i].sess, 0); return tot ? v.reduce((s, i) => s + Math.min(ARG[i].sess, fatte(S, i)), 0) / tot : 0; };

// ---- backup
export function leggiBackup(testo) {
  let b; try { b = JSON.parse(testo); } catch { throw Error('Questo file non è un backup leggibile.'); }
  if (b?.app !== 'rotta-genio') throw Error('Questo file non viene da Rotta Genio.');
  if (b.schema_version > SCHEMA) throw Error('Il backup è di una versione più nuova: aggiorna prima l\'app.');
  const v = nuovoStato('2027-01-01');
  for (const k of ['sessioni', 'prove', 'mie']) if (!Array.isArray(b[k])) throw Error('Il backup è incompleto.');
  for (const k of ['imp', 'test', 'arg', 'dom', 'carte', 'ripassi']) if (!b[k] || typeof b[k] !== 'object' || Array.isArray(b[k])) throw Error('Il backup è incompleto.');
  const D = /^\d{4}-\d\d-\d\d$/;
  if (!D.test(b.inizio) || !D.test(b.imp.scritta) || !(b.imp.minuti > 0) || !Array.isArray(b.imp.liberi) || !Array.isArray(b.imp.leggeri)) throw Error('Il backup ha impostazioni non valide.');
  if (Object.values(b.carte).some((c) => !D.test(c?.d) || !(c.p >= 0 && c.p <= 4))) throw Error('Il backup ha carte non valide.');
  return Object.fromEntries(Object.keys(v).map((k) => [k, b[k] ?? v[k]]));
}
export const diarioCsv = (S) => ['data;minuti;argomento;esito;verifica;nota', ...S.sessioni.map((s) => [s.data, s.minuti, s.titolo, s.esito, s.verifica ? `${s.verifica.ok}/${s.verifica.tot}` : '', s.nota].map((x) => { let t = String(x ?? ''); if (/^[=+\-@]/.test(t)) t = "'" + t; return `"${t.replace(/"/g, '""')}"`; }).join(';'))].join('\r\n');
