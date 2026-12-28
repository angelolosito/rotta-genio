import { MATERIE, ARG } from '../dati/materie.js';
import { DOMANDE, DOM } from '../dati/domande.js';
import { CARTE } from '../dati/carte.js';
import { LEZIONI } from '../dati/lezioni.js';
import { GUIDE } from '../dati/guide.js';
import { LIBRI } from '../dati/libri.js';
import * as X from './logica.js';

const $ = (s) => document.querySelector(s), CHIAVE = 'rotta-genio';
const FILE_OK = /github\.io$|^localhost$/.test(location.hostname); // nell'anteprima i download sono bloccati
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const PED = /([A-Za-zβα])_([A-Z][A-Za-z0-9]*|m\b|v\b)/g; // V_CE diventa V con pedice
const ped = (h) => h.replace(PED, '$1<sub>$2</sub>');
const pedGuida = (h) => h.split(/(<svg[\s\S]*?<\/svg>)/).map((x) => x.startsWith('<svg') ? x.replace(PED, '$1<tspan dy="4" font-size="10">$2</tspan>') : ped(x)).join('');
const oggi = () => X.iso(new Date());
const dataIt = (s, o = { day: 'numeric', month: 'long' }) => { const [a, m, g] = s.split('-').map(Number); return new Date(a, m - 1, g, 12).toLocaleDateString('it-IT', o); };
let S, salvaOk = true, vista = 'oggi', sub = null, orologio = null, avvisoT;

// ---- salvataggio
function leggi() { let t = null; try { t = localStorage.getItem(CHIAVE); } catch { salvaOk = false; } if (t) try { return X.leggiBackup(t); } catch { try { localStorage.setItem(CHIAVE + '-rotto', t); } catch {} } return X.nuovoStato(oggi()); }
function salva() { try { localStorage.setItem(CHIAVE, JSON.stringify(S)); salvaOk = true; } catch { if (salvaOk) avviso('Non riesco a salvare su questo dispositivo: copia un backup dalle Impostazioni.'); salvaOk = false; } }
function avviso(t) { const a = $('#avviso'); a.textContent = t; a.classList.add('su'); clearTimeout(avvisoT); avvisoT = setTimeout(() => a.classList.remove('su'), 3800); }
async function copia(t, ok) { try { await navigator.clipboard.writeText(t); avviso(ok); } catch { apriFoglio('Copia il testo', `<textarea id="da-copiare" rows="9" readonly>${esc(t)}</textarea><p class="nota">Tieni premuto sul testo e scegli Copia.</p>`); $('#da-copiare').select(); } }
function scarica(nome, t, tipo) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: tipo })); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }

// ---- foglio
function apriFoglio(t, h) { const d = $('#foglio'); d.innerHTML = `<div class="riga"><h2>${esc(t)}</h2><button class="tondo" data-a="chiudi-foglio" aria-label="Chiudi">✕</button></div>${h}`; if (!d.open) d.showModal(); }
const chiudiFoglio = () => $('#foglio').open && $('#foglio').close();

// ---- pezzi
const NOMI = { carte: 'Ripasso carte', lezione: 'Spiegazione', guida: 'Studio guidato', esercizi: 'Esercizi', pratica: 'Pratica', scaletta: 'Scaletta da tema', inglese: 'Inglese', verifica: 'Verifica finale', test: 'Test' };
const STATI = { fare: 'Da fare', corso: 'In corso', ok: 'Consolidato' };
const testa = (t, extra = '') => `<header class="testa"><h1 tabindex="-1">${esc(t)}</h1>${extra}</header>`;
const indietro = (a, t) => `<button class="indietro" data-a="${a}">‹ ${t}</button>`;

const PUNTI = [[26, 150], [92, 104], [172, 128], [250, 66], [330, 34]];
function carta() { // la rotta: cinque fasi, l'aereo sta dove sei
  const f = X.fase(S, oggi()), d = Math.max(0, X.giorni(S.inizio, oggi())) / Math.max(1, X.giorni(S.inizio, S.imp.scritta));
  let x = PUNTI[0][0], y = PUNTI[0][1], i = Math.max(0, f), q = 0;
  if (f > 0) { const a = X.FASI[f][1], b = X.FASI[f + 1]?.[1] ?? 1; q = Math.min(1, Math.max(0, (d - a) / (b - a))); }
  const A = PUNTI[Math.max(0, i - 1)], B = PUNTI[i] || PUNTI[4];
  if (f > 0) { x = A[0] + (B[0] - A[0]) * q; y = A[1] + (B[1] - A[1]) * q; }
  const N = f > 0 ? B : PUNTI[1], ang = Math.atan2(N[1] - y, N[0] - x || 1) * 180 / Math.PI + 90;
  const via = PUNTI.map((p) => p.join(' ')).join('L');
  const tacche = [...Array(36)].map((_, k) => `<path d="M0 -58V${k % 9 ? -52 : -46}" transform="rotate(${k * 10})"/>`).join('');
  return `<svg class="rotta" viewBox="0 0 360 188" role="img" aria-label="Fase attuale: ${X.FASI[f][0]}"><g class="rosa" transform="translate(250 66)"><circle r="58"/>${tacche}</g><path class="via" d="M${via}"/><path class="fatta" d="M${PUNTI.slice(0, Math.max(1, i)).map((p) => p.join(' ')).join('L')}L${x} ${y}"/>${PUNTI.map((p, k) => `<g transform="translate(${p})" class="wp ${k <= f ? 'si' : ''}"><path d="M0-8L7 5H-7Z"/><text x="${[-12, 0, 0, 13, 14][k]}" y="${[28, -15, 23, 20, -15][k]}" text-anchor="${['start', 'middle', 'middle', 'start', 'end'][k]}">${X.FASI[k][0]}</text></g>`).join('')}<path class="aereo" d="M0-13L3-4L13 3V6L3 3L2 9L6 12V14L0 12L-6 14V12L-2 9L-3 3L-13 6V3L-3-4Z" transform="translate(${x} ${y}) rotate(${ang})"/></svg>`;
}

// ---- viste
const V = {
  oggi() {
    const o = oggi(), p = S.corrente?.piano || X.pianoOggi(S, o), gia = S.sessioni.some((s) => s.data === o), sett = X.settimana(S, o), n = sett.filter((g) => g.fatto).length;
    const mancano = X.giorni(o, S.imp.scritta), tot = p.passi?.reduce((s, x) => s + x.min, 0), dovute = X.carteOggi(S, o).length;
    let c;
    if (S.corrente) c = `<h1 tabindex="-1">${esc(p.titolo)}</h1><p>Hai una sessione aperta. Riprendi da dove eri.</p><button class="primo" data-a="riprendi">Riprendi</button><button class="testo" data-a="annulla">Lasciala perdere</button>`;
    else if (gia) c = `<h1 tabindex="-1">Per oggi hai finito</h1><p>${esc(S.sessioni.filter((s) => s.data === o).map((s) => s.titolo).join(', '))}. Basta così.</p><button class="testo" data-a="extra">Ho ancora voglia: un'altra sessione</button>`;
    else if (p.tipo === 'libero') c = `<h1 tabindex="-1">Oggi è libero</h1><p>Niente da recuperare. Il piano riprende da solo.</p><button class="testo" data-a="extra">Voglio studiare lo stesso</button>`;
    else c = `<h1 tabindex="-1">${esc(p.titolo)}</h1><p>${esc(p.obiettivo)}</p><button class="primo" data-a="inizia">Inizia, ${tot} minuti</button><ol class="passi">${p.passi.map((x) => `<li><span>${NOMI[x.k]}</span><b>${x.min} min</b></li>`).join('')}</ol>`;
    const vecchio = S.sessioni.length >= 5 && (!S.backup || X.giorni(S.backup, o) > 21);
    return `<section class="cielo"><div class="riga"><span>${esc(dataIt(o, { weekday: 'long', day: 'numeric', month: 'long' }))}</span><button class="tondo" data-a="imp" aria-label="Impostazioni"><svg viewBox="0 0 24 24"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/></svg></button></div>${carta()}</section>
    <section class="oggi">${c}</section>
    <section><h2>Questa settimana</h2><ul class="sett">${sett.map((g, i) => `<li class="${g.fatto ? 'si' : ''} ${g.tipo} ${g.d === o ? 'ora' : ''}" aria-label="${dataIt(g.d, { weekday: 'long' })}: ${g.fatto ? 'fatto' : g.tipo === 'libero' ? 'libero' : 'non fatto'}"><i></i>${'LMMGVSD'[i]}</li>`).join('')}</ul><p class="nota">${n === 1 ? '1 giorno fatto' : n + ' giorni fatti'}. Se salti, il piano si sposta e basta.</p></section>
    <section class="due"><button data-a="vai" data-v="carte"><b>${dovute}</b>${dovute === 1 ? 'carta da ripassare' : 'carte da ripassare'}</button><button data-a="imp"><b>${mancano > 0 ? mancano : '–'}</b>giorni alla scritta (data stimata)</button></section>
    ${vecchio ? '<section><p>I progressi stanno solo su questo dispositivo. È il momento di salvare un backup.</p><button class="secondo" data-a="imp">Vai al backup</button></section>' : ''}`;
  },
  materie() {
    if (sub) return argomento(sub);
    return testa('Materie') + '<button class="primo" data-a="arg" data-id="piano">Vedi il piano mese per mese</button><br>' + MATERIE.map((m) => `<section><div class="riga"><h2>${m.nome}</h2>${m.id !== 'ing' ? `<b>${Math.round(X.avanzamento(S, m.id) * 100)}%</b>` : ''}</div>${m.blocchi.map((b) => { const ok = b.arg.filter((i) => X.statoArg(S, i) === 'ok').length; return `<details><summary><span>${b.nome}</span><small>${ok} su ${b.arg.length}</small></summary><ul class="lista">${b.arg.map((i) => { const s = X.statoArg(S, i); return `<li><button data-a="arg" data-id="${i}"><i class="st ${s}"></i><span>${esc(ARG[i].nome)}<small>${STATI[s]}${pronta(i) ? ', ' + pronta(i) : ''}${S.arg[i]?.ultimo ? ', visto il ' + dataIt(S.arg[i].ultimo) : ''}</small></span></button></li>`; }).join('')}</ul></details>`; }).join('')}</section>`).join('');
  },
  quiz() {
    if (sub === 'corso') return quizHtml();
    if (sub === 'esito') return esitoHtml();
    const n = (f) => DOMANDE.filter(f).length;
    return testa('Quiz') + `<section><h2>Inglese, come alla prova</h2><p>40 domande in 20 minuti. +0,75 se giusta, −0,15 se sbagliata, 0 se omessa. Soglia 18 su 30.</p><button class="primo" data-a="quiz" data-q="inglese">Avvia la simulazione</button><p class="nota">Le domande sono sempre le stesse 40: dopo la prima volta il punteggio è meno indicativo.</p></section>
    <section><h2>Allenamento</h2><ul class="lista">${[['misto', 'Misto', 'Matematica ed elettronica, 10 domande'], ['mat', 'Matematica', n((d) => ARG[d.arg].mat === 'mat') + ' domande in banca'], ['ele', 'Elettronica', n((d) => ARG[d.arg].mat === 'ele') + ' domande in banca'], ['ing', 'Inglese senza tempo', n((d) => d.id[0] === 'p') + ' domande di allenamento'], ['errori', 'Solo i miei errori', Object.values(S.dom).filter((d) => !d.bene).length + ' da rivedere']].map(([k, t, d]) => `<li><button data-a="quiz" data-q="${k}"><span>${t}<small>${d}</small></span></button></li>`).join('')}</ul></section>`;
  },
  carte() {
    if (sub === 'corso') return carteHtml();
    const o = oggi(), d = X.carteOggi(S, o).length, tot = Object.keys(S.carte).filter((i) => X.carta(S, i)).length;
    return testa('Carte') + `<section><p class="grande"><b>${d}</b> da ripassare oggi</p>${d ? '<button class="primo" data-a="ripassa">Ripassa</button>' : `<p>${tot ? 'Niente in scadenza.' : 'Le carte arrivano da sole quando studi un argomento o sbagli una domanda.'}</p>`}<p class="nota">Ne vedi al massimo ${X.MAX_CARTE} al giorno. Tornano dopo 1, 3, 7, 16 e 35 giorni.</p></section>
    <section><h2>Il tuo mazzo</h2><p>${tot} attive su ${CARTE.length + S.mie.length + Object.keys(S.carte).filter((i) => i.startsWith('q:')).length} disponibili.</p><button class="secondo" data-a="nuova-carta">Scrivi una carta tua</button></section>`;
  },
  diario() {
    const tot = S.sessioni.reduce((s, x) => s + x.minuti, 0), err = {};
    for (const [id, d] of Object.entries(S.dom)) if (d.e && DOM[id]) err[DOM[id].arg] = (err[DOM[id].arg] || 0) + d.e;
    const top = Object.entries(err).sort((a, b) => b[1] - a[1]).slice(0, 5), mx = top[0]?.[1] || 1;
    return testa('Diario') + `<section class="due"><div><b>${S.sessioni.length}</b>sessioni</div><div><b>${(tot / 60).toLocaleString('it-IT', { maximumFractionDigits: 1 })}</b>ore di studio</div></section>
    <section><h2>Programma coperto</h2>${['mat', 'ele'].map((k) => { const p = Math.round(X.avanzamento(S, k) * 100); return `<div class="barra"><span>${X.TEST[k]}</span><b>${p}%</b><i><u style="width:${p}%"></u></i></div>`; }).join('')}</section>
    ${top.length ? `<section><h2>Dove sbagli di più</h2>${top.map(([i, n]) => `<div class="barra err"><span>${esc(ARG[i].nome)}</span><b>${n}</b><i><u style="width:${n / mx * 100}%"></u></i></div>`).join('')}</section>` : ''}
    ${S.prove.length ? `<section><h2>Test e simulazioni</h2><ul class="log">${[...S.prove].reverse().slice(0, 12).map((p) => `<li><b>${esc(p.nome)}</b><span>${esc(p.esito)}</span><small>${dataIt(p.data)}</small></li>`).join('')}</ul></section>` : ''}
    <section><h2>Sessioni</h2>${S.sessioni.length ? `<ul class="log">${[...S.sessioni].reverse().slice(0, 40).map((s) => `<li><b>${esc(s.titolo)}</b><span>${s.minuti} min, ${esc(s.esito)}${s.verifica ? `, verifica ${s.verifica.ok} su ${s.verifica.tot}` : ''}</span><small>${dataIt(s.data)}</small>${s.nota ? `<p>${esc(s.nota)}</p>` : ''}</li>`).join('')}</ul>` : '<p>Qui troverai le sessioni fatte, con note e scalette.</p>'}</section>`;
  },
  sessione() {
    const c = S.corrente; if (!c) { vista = 'oggi'; return V.oggi(); }
    const p = c.piano, k = p.passi[c.i];
    const barra = `<div class="avanza"><button class="indietro" data-a="esci">‹ Esci</button><ol>${p.passi.map((x, i) => `<li class="${i < c.i ? 'si' : i === c.i ? 'ora' : ''}"><span class="sr">${NOMI[x.k]}</span></li>`).join('')}</ol></div>`;
    if (!k) return barra + fineHtml();
    const a = ARG[p.arg], avanti = `<button class="primo" data-a="passo">Avanti</button>`;
    const capo = `<p class="nota">${NOMI[k.k]}, circa ${k.min} min</p>`;
    if (k.k === 'carte') return barra + carteHtml();
    if (['test', 'inglese', 'esercizi'].includes(k.k)) return barra + (sub === 'esito' ? esitoHtml() : quizHtml());
    if (k.k === 'verifica') return barra + (c.quiz ? (sub === 'esito' ? esitoHtml() : quizHtml()) : vocaleHtml());
    if (k.k === 'lezione') return barra + capo + `<h1 tabindex="-1">${esc(a.nome)}</h1>` + (GUIDE[p.arg] ? parteHtml(p.arg, p.n) : lezioneHtml(p.arg)) + avanti;
    if (k.k === 'guida') return barra + capo + `<h1 tabindex="-1">${esc(a.nome)}</h1><p>Per questo argomento la guida non è ancora scritta: chiedi a Claude di prepararla. Intanto, i punti da capire sono questi:</p><ul class="punti">${a.punti.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>${libriHtml(p.arg)}<p>Alla fine scrivi in due righe la cosa più importante.</p>${nota('Cosa hai capito')}<button class="secondo" data-a="chiedi" data-id="${p.arg}">Copia la richiesta di lezione per Claude</button>` + avanti;
    if (k.k === 'pratica') return barra + capo + `<h1 tabindex="-1">${esc(a.nome)}</h1><p>${a.mat === 'mat' ? 'Svolgi 5 esercizi su questi punti, dal più facile. Segna qui quello che ti ha bloccato.' : 'Chiudi il libro e spiega l\'argomento in 6-8 righe, come se parlassi a un collega.'}</p><ul class="punti">${a.punti.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>${nota('Note')}` + avanti;
    return barra + capo + `<h1 tabindex="-1">Scaletta da tema</h1><p>«Il candidato descriva i principi e le applicazioni aeronautiche di: ${esc(a.nome.toLowerCase())}.»</p><p class="nota">Traccia simulata. Scrivi solo i punti, nell'ordine in cui li svolgeresti: definizione, principio, schema o formula, applicazione di bordo, limiti.</p>${nota('La tua scaletta', 9)}<button class="secondo" data-a="correggi" data-id="${p.arg}">Copia per la correzione di Claude</button>` + avanti;
  },
  imp() {
    const i = S.imp, G = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'], pass = i.anzianita;
    return indietro('vai-oggi', 'Oggi') + testa('Impostazioni') + `<section><h2>Ritmo</h2><label>Minuti al giorno<select id="i-min">${[15, 20, 30, 45].map((m) => `<option ${m === i.minuti ? 'selected' : ''}>${m}</option>`).join('')}</select></label><p>Tocca un giorno per cambiarlo: studio, leggero, libero.</p><div class="giorni">${G.map((g, n) => { const t = i.liberi.includes(n + 1) ? 'libero' : i.leggeri.includes(n + 1) ? 'leggero' : 'studio'; return `<button class="${t}" data-a="giorno" data-n="${n + 1}">${g}<small>${t}</small></button>`; }).join('')}</div></section>
    <section><h2>Concorso</h2><label>Data della prova scritta<input type="date" id="i-scritta" value="${esc(i.scritta)}"></label><p class="nota">Giugno 2028 è una stima basata sull'ultima edizione. Cambiala appena esce il bando: le fasi si ricalcolano.</p><label>Anzianità maturata dal<input type="date" id="i-anz" value="${esc(i.anzianita)}"></label><p class="nota">${pass ? `Puoi fare domanda solo se la scadenza del bando cade dal ${dataIt(pass, { day: 'numeric', month: 'long', year: 'numeric' })} in poi.` : 'I requisiti vanno posseduti alla scadenza delle domande.'}</p></section>
    <section><h2>Backup</h2><p>${S.backup ? 'Ultimo: ' + dataIt(S.backup) + '.' : 'Mai fatto.'} Contiene note e risultati: tienilo su Drive, non in un repository pubblico.</p>${FILE_OK ? '<button class="primo" data-a="esporta">Salva il backup</button>' : '<p>Questa è la versione di prova: qui puoi solo copiare il testo.</p>'}<button class="secondo" data-a="copia-backup">Copia il backup come testo</button>${FILE_OK ? '<button class="secondo" data-a="csv">Salva il diario in CSV</button>' : ''}<button class="secondo" data-a="importa">Ripristina un backup</button></section>
    <section><h2>Informazioni</h2><p>Fatti del concorso: edizione «anno 2025», bando del 23 aprile 2026. Vanno riverificati sul bando nuovo.</p><p>Le fonti accanto alle domande indicano dove controllare. Punteggi e simulazioni sono stime didattiche.</p></section>`;
  },
};
const nota = (l, r = 4) => `<label>${l}<textarea id="nota" rows="${r}">${esc(S.corrente?.nota)}</textarea></label>`;
const lezioneHtml = (id) => `<article class="lez">${LEZIONI[id].html}<p class="fonte">${esc(LEZIONI[id].fonte)}</p></article>`;
const libriHtml = (id) => LIBRI[id] ? `<div class="libri"><b>Nei tuoi libri</b><ul>${LIBRI[id].map(([t, p]) => `<li>${esc(t)}, pag. ${p}</li>`).join('')}</ul></div>` : '';
const parteHtml = (id, n) => { const g = GUIDE[id], p = g.parti[n]; return `<article class="lez"><h2>Parte ${n + 1} di ${g.parti.length}: ${esc(p.t)}</h2>${pedGuida(p.html)}<p class="fonte">Testo scritto da Claude.${g.fonti.length ? ` Per approfondire: ${g.fonti.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join('; ')}.` : ''}</p>${libriHtml(id)}</article>`; };
const pronta = (id) => GUIDE[id] ? 'guida completa' : LEZIONI[id] ? 'lezione breve' : '';
function pianoHtml() {
  const { voci, finito } = X.calendario(S, oggi()), mesi = {};
  for (const v of voci) (mesi[v.d.slice(0, 7)] ||= []).push(v);
  const n = Object.values(ARG).filter((a) => a.sess), g = n.filter((a) => GUIDE[a.id]).length;
  return indietro('arg-via', 'Materie') + testa('Il piano completo') + `<p>${finito ? `Se studi ogni giorno previsto, finisci tutto il programma verso <b>${dataIt(finito, { month: 'long', year: 'numeric' })}</b>. Da lì alla scritta restano ripasso, temi e simulazioni.` : 'Con questo ritmo il programma non si chiude prima della scritta: aumenta i minuti o i giorni di studio.'}</p><p>Se salti, le date scorrono in avanti da sole.</p><p class="nota">Guide complete pronte: ${g} su ${n.length}.</p>${Object.entries(mesi).map(([m, v], i) => `<details ${i ? '' : 'open'}><summary><span class="mese">${dataIt(m + '-01', { month: 'long', year: 'numeric' })}</span><small>${v.length}</small></summary><ul class="lista">${v.map((x) => x.arg ? `<li><button data-a="arg" data-id="${x.arg}"><i class="st ${X.statoArg(S, x.arg)}"></i><span>${esc(ARG[x.arg].nome)}<small>dal ${dataIt(x.d)}${pronta(x.arg) ? ', ' + pronta(x.arg) : ', guida da scrivere'}</small></span></button></li>` : `<li class="solo">${esc(x.t)}<small>${dataIt(x.d)}</small></li>`).join('')}</ul></details>`).join('')}`;
}
function argomento(id) {
  if (id === 'piano') return pianoHtml();
  const a = ARG[id], n = DOMANDE.filter((d) => d.arg === id).length, att = CARTE.filter((c) => c.arg === id), manc = att.filter((c) => !S.carte[c.id]).length;
  return indietro('arg-via', 'Materie') + testa(a.nome) + `<p class="nota">${a.blocco}. ${STATI[X.statoArg(S, id)]}${a.sess ? `, ${Math.min(X.fatte(S, id), a.sess)} sessioni su ${a.sess}` : ''}</p><section><h2>Da saper spiegare</h2><ul class="punti">${a.punti.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
  <div class="azioni">${n ? `<button class="secondo" data-a="quiz" data-q="arg:${id}">Quiz, ${Math.min(n, 10)} domande</button>` : ''}${att.length ? `<button class="secondo" data-a="attiva" data-id="${id}" ${manc ? '' : 'disabled'}>${manc ? `Aggiungi ${manc} carte` : 'Carte già nel mazzo'}</button>` : ''}${!LEZIONI[id] && !GUIDE[id] && a.sess ? `<button class="secondo" data-a="chiedi" data-id="${id}">Copia la richiesta di lezione per Claude</button>` : ''}</div>${GUIDE[id] ? GUIDE[id].parti.map((p, i) => `<details class="parte" ${i === Math.min(X.fatte(S, id), GUIDE[id].parti.length - 1) ? 'open' : ''}><summary><b>Parte ${i + 1}: ${esc(p.t)}</b></summary>${parteHtml(id, i)}</details>`).join('') : LEZIONI[id] ? lezioneHtml(id) : a.sess ? libriHtml(id) + '<p class="nota">La guida di questo argomento non è ancora scritta.</p>' : ''}`;
}

// ---- quiz: vive in S.corrente durante la sessione, altrimenti in Q
let Q = null;
const quizOra = () => S.corrente && vista === 'sessione' ? S.corrente.quiz : Q;
const nuovoQuiz = (ids, o = {}) => ({ ids, ord: Object.fromEntries(ids.map((i) => [i, X.mescola(4)])), i: 0, risp: {}, esame: false, fine: null, nome: 'Quiz', ...o });
const quizTest = (k) => nuovoQuiz(DOMANDE.filter((d) => d.test && ARG[d.arg].mat === k).map((d) => d.id), { esame: true, test: k, ing: k === 'ing', nome: `Test d'ingresso, ${X.TEST[k].toLowerCase()}`, fine: k === 'ing' ? Date.now() + 12e5 : null });
function quizHtml() {
  const q = quizOra(); if (!q) return ''; const id = q.ids[q.i], d = DOM[id], r = q.risp[id], dato = r !== undefined, ult = q.i === q.ids.length - 1;
  return `<div class="riga stato"><span>${q.i + 1} di ${q.ids.length}</span>${q.fine ? '<b id="tempo" role="timer"></b>' : ''}</div><h1 class="dom" tabindex="-1">${ped(esc(d.testo))}</h1><div class="opz" role="group">${q.ord[id].map((k) => `<button data-a="risp" data-k="${k}" aria-pressed="${r === k}" class="${!q.esame && dato ? (k === 0 ? 'giusta' : k === r ? 'errata' : '') : r === k ? 'scelta' : ''}" ${!q.esame && dato ? 'disabled' : ''}>${ped(esc(d.opz[k]))}</button>`).join('')}</div>
  ${q.esame ? `<div class="coppia"><button class="secondo" data-a="q-prima" ${q.i ? '' : 'disabled'}>Precedente</button><button class="primo" data-a="q-dopo">${ult ? 'Consegna' : dato && r !== null ? 'Avanti' : q.ing ? 'Ometti' : 'Non lo so'}</button></div>` : dato ? `<div class="spieg"><b>${r === 0 ? 'Giusto.' : r === null ? 'La risposta era: ' + esc(d.opz[0]) + '.' : 'Non è questa.'}</b> ${ped(esc(d.spieg))}<p class="fonte">Dove controllare: ${esc(d.fonte)}</p></div><button class="primo" data-a="q-dopo">${ult ? 'Vedi com\'è andata' : 'Avanti'}</button>` : '<button class="testo" data-a="risp" data-k="n">Non lo so</button>'}`;
}
function esitoHtml() {
  const q = quizOra(); if (!q) return ''; const ok = q.ids.filter((i) => q.risp[i] === 0).length, sb = q.ids.filter((i) => q.risp[i] !== 0);
  const p = q.ing ? X.punteggioInglese(q.ids, q.risp) : null, num = (x) => x.toLocaleString('it-IT');
  return `<h1 tabindex="-1">${p ? `${num(p.voto)} su 30` : `${ok} su ${q.ids.length}`}</h1><p>${p ? `${p.giuste} giuste, ${p.errate} sbagliate, ${p.omesse} omesse. ${p.superata ? `Sopra la soglia di 18. Incremento in graduatoria: ${p.voto >= 20 && p.voto < 29 ? 'circa ' : ''}${num(p.incremento)} punti.` : 'La soglia è 18: ora sai da dove parti.'}` : q.test ? 'È la tua base di partenza, non un voto.' : sb.length ? 'Gli errori tornano da domani tra le carte, pochi per volta.' : 'Tutte giuste.'}</p>${p?.superata && p.voto >= 20 && p.voto < 29 ? '<p class="nota">Tra 9 e 15 punti il valore è una stima: la tabella completa va presa dal bando.</p>' : ''}
  <button class="primo" data-a="${S.corrente && vista === 'sessione' ? 'passo' : 'quiz-via'}">${S.corrente && vista === 'sessione' ? 'Avanti' : 'Fine'}</button>${sb.length ? `<section><h2>Da rivedere</h2>${sb.map((i) => `<details><summary><span>${ped(esc(DOM[i].testo))}</span></summary><p><b>${ped(esc(DOM[i].opz[0]))}</b></p><p>${ped(esc(DOM[i].spieg))}</p><p class="fonte">Dove controllare: ${esc(DOM[i].fonte)}</p></details>`).join('')}</section>` : ''}`;
}
function consegna() {
  const q = quizOra(); if (!q || q.reg) return; q.reg = true;
  for (const i of q.ids) if (q.risp[i] === undefined) q.risp[i] = null;
  X.registraQuiz(S, q.ids, q.risp, oggi());
  const ok = q.ids.filter((i) => q.risp[i] === 0).length;
  if (q.esame) S.prove.push({ data: oggi(), nome: q.nome, esito: q.ing ? `${X.punteggioInglese(q.ids, q.risp).voto.toLocaleString('it-IT')} su 30` : `${ok} su ${q.ids.length}` });
  if (q.test) S.test[q.test] = { data: oggi(), ok, tot: q.ids.length };
  sub = 'esito'; salva(); disegna(true);
}

// ---- verifica a voce, per gli argomenti senza domande in banca
function vocaleHtml() {
  const c = S.corrente, a = ARG[c.piano.arg], v = c.voce ||= { i: 0, ok: 0 };
  return `<p class="nota">Verifica finale, ${v.i + 1} di 3</p><h1 class="dom" tabindex="-1">Spiega a voce alta: ${esc(a.punti[v.i][0].toLowerCase() === a.punti[v.i][0] || /^[A-ZÀ-Ú]{2}|^[A-Z] /.test(a.punti[v.i]) ? a.punti[v.i] : a.punti[v.i][0].toLowerCase() + a.punti[v.i].slice(1))}</h1><p>Un minuto, senza guardare il testo. Poi controlla e scegli.</p><div class="opz"><button data-a="voce" data-k="1">L'ho spiegato bene</button><button data-a="voce" data-k="0.5">Così così</button><button data-a="voce" data-k="0">Non ancora</button></div>`;
}
function fineHtml() {
  const c = S.corrente, min = Math.min(90, Math.max(1, Math.round((c.ms || 0) / 6e4)));
  return `<h1 tabindex="-1">Sessione finita</h1>${c.piano.tipo === 'test' ? '' : '<p>Com\'è stata?</p>'}<label>Minuti<input type="number" id="f-min" min="1" max="240" inputmode="numeric" value="${c.minuti || min}"></label>${nota('Nota per il diario, se vuoi', 3)}<div class="opz">${(c.piano.tipo === 'test' ? [['fatto', 'Salva nel diario']] : [['facile', 'Facile'], ['giusta', 'Giusta'], ['difficile', 'Difficile, voglio rivederla']]).map(([k, t]) => `<button data-a="chiudi" data-k="${k}">${t}</button>`).join('')}</div>`;
}

// ---- carte
let R = null;
function carteHtml() {
  if (!R) R = { coda: X.carteOggi(S, oggi()).slice(0, vista === 'sessione' ? 8 : 99), i: 0, girata: false };
  const id = R.coda[R.i], ses = vista === 'sessione';
  if (!id) return `<h1 tabindex="-1">Carte finite</h1><p>${R.i ? `Ne hai ripassate ${R.i}.` : 'Oggi non ce ne sono.'}</p><button class="primo" data-a="${ses ? 'passo' : 'carte-via'}">${ses ? 'Avanti' : 'Fine'}</button>`;
  const c = X.carta(S, id);
  return `${ses ? '' : indietro('carte-via', 'Carte')}<p class="nota">${R.i + 1} di ${R.coda.length}, ${esc(ARG[c.arg]?.nome || 'Carta tua')}</p><div class="carta"><h1 tabindex="-1">${ped(esc(c.f))}</h1>${R.girata ? `<p>${ped(esc(c.r))}</p>` : ''}</div>${R.girata ? '<div class="tre"><button data-a="valuta" data-k="0">Difficile</button><button data-a="valuta" data-k="1">Medio</button><button data-a="valuta" data-k="2">Facile</button></div>' : '<button class="primo" data-a="gira">Mostra la risposta</button>'}`;
}

// ---- disegno
const VOCI = [['oggi', 'Oggi', 'M12 3l2 7 7 5v2l-7-2-1 4 2 2H9l2-2-1-4-7 2v-2l7-5z'], ['materie', 'Materie', 'M4 5h16M4 12h16M4 19h10'], ['quiz', 'Quiz', 'M4 12l5 5L20 6'], ['carte', 'Carte', 'M4 8h12v12H4zM8 8V4h12v12h-4'], ['diario', 'Diario', 'M4 20V10M10 20V4M16 20v-7M21 20H3']];
function disegna(cima) {
  const v = $('#vista'); v.innerHTML = V[vista](); v.className = 'v-' + vista;
  $('#barra').hidden = vista === 'sessione' || sub === 'corso';
  $('#barra').innerHTML = VOCI.map(([k, t, d]) => `<button data-a="vai" data-v="${k}" ${k === vista ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24"><path d="${d}"/></svg>${t}</button>`).join('');
  if (cima) { scrollTo(0, 0); v.querySelector('h1')?.focus({ preventScroll: true }); }
  tempo();
}
function tempo() {
  clearInterval(orologio); const q = quizOra(); if (!q?.fine || q.reg || !$('#tempo')) return;
  const batti = () => { const s = Math.max(0, Math.ceil((q.fine - Date.now()) / 1000)), e = $('#tempo'); if (e) { e.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; e.classList.toggle('poco', s < 120); } if (!s) { clearInterval(orologio); consegna(); } };
  orologio = setInterval(batti, 500); batti();
}
function prepara() { // apre il passo corrente
  const c = S.corrente, k = c.piano.passi[c.i]; sub = null; R = null;
  if (!k || c.quiz) { if (c.quiz?.reg) sub = 'esito'; return; }
  const mat = (d) => d.arg === c.piano.arg;
  if (k.k === 'test') c.quiz = quizTest(c.piano.quale);
  if (k.k === 'inglese') c.quiz = nuovoQuiz(X.scegli(S, (d) => d.id[0] === 'p', k.n), { nome: 'Inglese' });
  if (k.k === 'esercizi') c.quiz = nuovoQuiz(c.usate = X.scegli(S, mat, 6), { nome: 'Esercizi' });
  if (k.k === 'verifica') { const ids = X.scegli(S, mat, 3, c.usate); if (ids.length === 3) c.quiz = nuovoQuiz(ids, { nome: 'Verifica' }); }
}
let da = Date.now(); // tempo attivo: ignora le pause oltre 5 minuti
function conta() { const n = Date.now(), d = n - da; da = n; if (S.corrente && vista === 'sessione' && d > 0) S.corrente.ms = (S.corrente.ms || 0) + Math.min(d, k5()); }
const k5 = () => ['lezione', 'guida', 'pratica', 'scaletta'].includes(S.corrente?.piano.passi[S.corrente.i]?.k) ? 15e5 : 3e5;
function inizia(p) { S.corrente = { piano: p, i: 0, quiz: null, nota: '', ms: 0 }; da = Date.now(); vista = 'sessione'; prepara(); salva(); disegna(true); navigator.storage?.persist?.().catch(() => {}); }
const vai = (v, s = null) => { vista = v; sub = s; R = null; Q = s === 'corso' && v === 'quiz' ? Q : null; disegna(true); };

const AZ = {
  vai: (e) => { chiudiFoglio(); vai(e.dataset.v); }, 'vai-oggi': () => vai('oggi'), imp: () => vai('imp'),
  arg: (e) => vai('materie', e.dataset.id), 'arg-via': () => vai('materie'), 'chiudi-foglio': chiudiFoglio,
  inizia: () => inizia(X.pianoOggi(S, oggi())), extra: () => inizia(X.pianoOggi(S, oggi(), 1)),
  riprendi: () => { da = Date.now(); vista = 'sessione'; prepara(); disegna(true); }, annulla: () => { S.corrente = null; salva(); disegna(true); },
  esci: () => vai('oggi'),
  passo: () => { const c = S.corrente, k = c.piano.passi[c.i]; if (k?.k === 'verifica' && c.quiz) c.ver = { ok: c.quiz.ids.filter((i) => c.quiz.risp[i] === 0).length, tot: 3 }; c.quiz = null; c.i++; prepara(); salva(); disegna(true); },
  voce: (e) => { const c = S.corrente, v = c.voce; v.ok += +e.dataset.k; if (++v.i >= 3) { c.ver = { ok: v.ok, tot: 3 }; c.i++; prepara(); } salva(); disegna(true); },
  chiudi: (e) => { const c = S.corrente, m = Math.min(240, Math.max(1, Math.round(+$('#f-min').value || 1))); X.chiudi(S, c.piano, oggi(), m, e.dataset.k, c.nota.trim(), c.ver); salva(); vai('oggi'); avviso('Salvata nel diario.'); },
  quiz: (e) => {
    const k = e.dataset.q, f = { misto: (d) => ARG[d.arg].mat !== 'ing', mat: (d) => ARG[d.arg].mat === 'mat', ele: (d) => ARG[d.arg].mat === 'ele', ing: (d) => d.id[0] === 'p', errori: (d) => S.dom[d.id] && !S.dom[d.id].bene }[k] || ((d) => 'arg:' + d.arg === k);
    const ids = k === 'inglese' ? X.scegli(S, (d) => d.id[0] === 'i', 40) : X.scegli(S, f, 10);
    if (!ids.length) return avviso('Nessuna domanda da rivedere.');
    Q = nuovoQuiz(ids, k === 'inglese' ? { esame: true, ing: true, fine: Date.now() + 12e5, nome: 'Simulazione inglese' } : {}); vai('quiz', 'corso');
  },
  'quiz-via': () => vai('quiz'),
  risp: (e) => { const q = quizOra(); q.risp[q.ids[q.i]] = e.dataset.k === 'n' ? null : +e.dataset.k; if (S.corrente) salva(); disegna(); (q.esame ? null : $('.spieg'))?.scrollIntoView({ block: 'nearest' }); },
  'q-dopo': () => { const q = quizOra(), id = q.ids[q.i]; if (q.risp[id] === undefined) q.risp[id] = null; if (q.i < q.ids.length - 1) { q.i++; if (S.corrente) salva(); disegna(true); } else { const om = q.ids.filter((i) => q.risp[i] == null).length; if (q.esame && om) apriFoglio('Consegni adesso?', `<p>${om === 1 ? 'Una domanda è' : om + ' domande sono'} senza risposta.</p><button class="primo" data-a="consegna">Consegna</button><button class="secondo" data-a="chiudi-foglio">Torno alle domande</button>`); else consegna(); } },
  'q-prima': () => { quizOra().i--; disegna(true); }, consegna: () => { chiudiFoglio(); consegna(); },
  ripassa: () => vai('carte', 'corso'), 'carte-via': () => vai('carte'), gira: () => { R.girata = true; disegna(); },
  valuta: (e) => { X.valuta(S, R.coda[R.i], +e.dataset.k, oggi()); R.i++; R.girata = false; salva(); disegna(true); },
  attiva: (e) => { const n = X.attiva(S, e.dataset.id, oggi()); salva(); disegna(); avviso(n === 1 ? '1 carta aggiunta.' : n + ' carte aggiunte.'); },
  'nuova-carta': () => apriFoglio('Carta nuova', '<label>Domanda<textarea id="c-f" rows="2"></textarea></label><label>Risposta<textarea id="c-r" rows="3"></textarea></label><button class="primo" data-a="salva-carta">Aggiungi al mazzo</button>'),
  'salva-carta': () => { const f = $('#c-f').value.trim(), r = $('#c-r').value.trim(); if (!f || !r) return avviso('Servono domanda e risposta.'); const id = 'mia-' + Date.now(); S.mie.push({ id, arg: '', f, r }); S.carte[id] = { p: 0, d: oggi() }; salva(); chiudiFoglio(); disegna(); avviso('Carta aggiunta.'); },
  chiedi: (e) => { const a = ARG[e.dataset.id]; copia(`Per la mia app Rotta Genio (concorso ruoli speciali AM, Genio, categoria elettronica) scrivi la lezione breve su "${a.nome}" (id ${a.id}, blocco ${a.blocco}).\nPunti da coprire: ${a.punti.join('; ')}.\nFormato: 10-15 minuti di lettura, italiano semplice, un esempio svolto, 5 domande a risposta multipla con spiegazione, 3 flashcard. Cita solo fonti aperte e verificale.`, 'Richiesta copiata: incollala in chat a Claude.'); },
  correggi: (e) => { const a = ARG[e.dataset.id]; copia(`Correggi questa scaletta per la prova scritta del concorso ruoli speciali AM, Genio, categoria elettronica.\nArgomento: ${a.nome}.\nDimmi: cosa manca rispetto all'Allegato C, errori tecnici con fonte, ordine dei punti, una sola priorità di miglioramento.\n\nScaletta:\n${S.corrente?.nota || '(vuota)'}`, 'Scaletta copiata: incollala in chat a Claude.'); },
  giorno: (e) => { const n = +e.dataset.n, i = S.imp, l = i.liberi.includes(n), g = i.leggeri.includes(n); if (!l && !g && [1, 2, 3, 4, 5, 6, 7].filter((x) => !i.liberi.includes(x) && !i.leggeri.includes(x)).length === 1) return avviso('Lascia almeno un giorno di studio.'); i.liberi = i.liberi.filter((x) => x !== n); i.leggeri = i.leggeri.filter((x) => x !== n); if (!l && !g) i.leggeri.push(n); else if (g) i.liberi.push(n); salva(); disegna(); },
  esporta: () => { S.backup = oggi(); salva(); scarica(`rotta-genio-${oggi()}.json`, JSON.stringify(S, null, 1), 'application/json'); disegna(); avviso('Controlla che il file sia nei Download.'); },
  'copia-backup': () => copia(JSON.stringify(S), 'Backup copiato. Incollalo in un posto privato.').then(() => { S.backup = oggi(); salva(); }),
  csv: () => scarica(`rotta-genio-diario-${oggi()}.csv`, '\ufeff' + X.diarioCsv(S), 'text/csv'),
  importa: () => apriFoglio('Ripristina un backup', '<p>Sostituisce i dati che hai adesso su questo dispositivo.</p><label>Scegli il file<input type="file" id="b-file" accept=".json,application/json"></label><label>Oppure incolla il testo<textarea id="b-testo" rows="4"></textarea></label><button class="primo" data-a="ripristina">Sostituisci i dati</button>'),
  ripristina: async () => { try { const f = $('#b-file').files[0], n = X.leggiBackup(f ? await f.text() : $('#b-testo').value); n.corrente = null; S = n; salva(); chiudiFoglio(); vai('oggi'); avviso('Dati ripristinati.'); } catch (e) { avviso(e.message); } },
  aggiorna: () => { attesaSw?.postMessage('attiva'); },
};
document.addEventListener('click', (ev) => { const e = ev.target.closest('[data-a]'); if (!e || e.disabled) return; conta(); AZ[e.dataset.a]?.(e); });
document.addEventListener('input', (ev) => { if (ev.target.id === 'nota' && S.corrente) { conta(); S.corrente.nota = ev.target.value; salva(); } if (ev.target.id === 'f-min' && S.corrente) S.corrente.minuti = ev.target.value; });
document.addEventListener('change', (ev) => { const k = { 'i-min': 'minuti', 'i-scritta': 'scritta', 'i-anz': 'anzianita' }[ev.target.id]; if (!k) return; const v = ev.target.value; if (k === 'scritta' && (!v || v <= S.inizio)) { avviso('Scegli una data futura.'); return disegna(); } S.imp[k] = k === 'minuti' ? +v : v; salva(); disegna(); });
$('#foglio').addEventListener('click', (e) => { if (e.target.id === 'foglio') chiudiFoglio(); });
let giornoVisto = oggi();
document.addEventListener('visibilitychange', () => { if (document.hidden) { conta(); salva(); } else { da = Date.now(); if (oggi() !== giornoVisto) { giornoVisto = oggi(); if (vista === 'oggi') disegna(); } tempo(); } });

// ---- offline
let attesaSw = null;
if ('serviceWorker' in navigator && location.hostname.endsWith('github.io')) navigator.serviceWorker.register('sw.js').then((r) => {
  const pronto = (w) => { attesaSw = w; $('#nuova').hidden = false; };
  if (r.waiting && navigator.serviceWorker.controller) pronto(r.waiting);
  r.addEventListener('updatefound', () => { const w = r.installing; w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) pronto(w); }); });
  let c = !navigator.serviceWorker.controller; navigator.serviceWorker.addEventListener('controllerchange', () => { if (c) { c = false; return; } location.reload(); });
}).catch(() => {});

S = leggi(); salva(); disegna();
