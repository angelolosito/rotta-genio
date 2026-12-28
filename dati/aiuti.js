// Pezzi comuni per scrivere le guide.
export const f = (...r) => `<p class="f">${r.join('<br>')}</p>`;
export const es = (...v) => `<h3>Esercizi</h3><p class="nota">Prova prima su carta, poi tocca per vedere la soluzione.</p>${v.map(([q, s]) => `<details class="es"><summary><span>${q}</span></summary><div>${s}</div></details>`).join('')}`;
export const att = (t) => `<div class="att"><b>Errore tipico.</b> ${t}</div>`;
export const tab = (...r) => `<div class="tab"><table>${r.map((x, i) => `<tr>${x.map((c) => i ? `<td>${c}</td>` : `<th>${c}</th>`).join('')}</tr>`).join('')}</table></div>`;
export const occhio = (t) => `<div class="occhio"><b>Nei tuoi appunti.</b> ${t}</div>`;
export const orale = (...v) => `<h3>All'orale, le domande probabili</h3><ul>${v.map(([q, r]) => `<li><b>«${q}»</b> ${r}</li>`).join('')}</ul>`;
