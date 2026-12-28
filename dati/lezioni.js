// Lezioni brevi: 10-15 minuti di lettura. Contenuto HTML scritto da noi.
export const LEZIONI = {
'alg-1': { min: 10, fonte: 'Allegato C, Algebra. I calcoli si verificano a mano.', html: `
<p>Quasi tutti gli errori nei passaggi lunghi nascono da due cose: i segni e gli esponenti. Sistemate queste, il resto dell'algebra scorre.</p>
<h3>Segni</h3><p>Nel prodotto, segni uguali danno più e segni diversi danno meno. Un meno davanti a una parentesi cambia <b>tutti</b> i segni dentro.</p>
<p class="f">5x² − (2x² − 3x) = 5x² − 2x² + 3x = 3x² + 3x</p>
<h3>Potenze</h3><p class="f">aᵐ · aⁿ = aᵐ⁺ⁿ<br>aᵐ : aⁿ = aᵐ⁻ⁿ<br>(aᵐ)ⁿ = aᵐⁿ<br>a⁰ = 1 e a⁻ⁿ = 1/aⁿ, con a ≠ 0</p>
<p>Attenzione alle parentesi: −3² = −9, mentre (−3)² = 9.</p>
<h3>Monomi e polinomi</h3><p>Un monomio è un coefficiente per delle lettere. Si sommano solo i monomi <b>simili</b>, cioè con la stessa parte letterale. Il grado di un polinomio è quello del suo monomio di grado più alto.</p>
<h3>Esempio svolto</h3><p>Calcola (2x − 1)(x + 3) − x(x − 4).</p>
<p class="f">(2x − 1)(x + 3) = 2x² + 6x − x − 3 = 2x² + 5x − 3<br>− x(x − 4) = − x² + 4x<br><b>Totale: x² + 9x − 3</b></p>
<p>Controllo veloce: con x = 1 il testo dà 1 · 4 − 1 · (−3) = 7, e il risultato 1 + 9 − 3 = 7. Sostituire un numero è il modo più rapido per scovare un errore.</p>` },
'alg-2': { min: 12, fonte: 'Allegato C, Algebra. I calcoli si verificano a mano.', html: `
<p>Scomporre vuol dire trasformare una somma in un prodotto. Serve per semplificare frazioni e risolvere equazioni.</p>
<h3>I prodotti da riconoscere a vista</h3>
<p class="f">(a ± b)² = a² ± 2ab + b²<br>(a + b)(a − b) = a² − b²<br>(a + b)³ = a³ + 3a²b + 3ab² + b³<br>a³ − b³ = (a − b)(a² + ab + b²)</p>
<h3>In che ordine provare</h3><ol><li>Raccogli il fattore comune.</li><li>Cerca un prodotto notevole.</li><li>Con x² + sx + p cerca due numeri con somma s e prodotto p.</li><li>Se non basta, usa Ruffini.</li></ol>
<h3>Ruffini</h3><p>Il <b>teorema del resto</b> dice che il resto di P(x) : (x − a) è P(a). Quindi, se P(a) = 0, allora x − a divide P(x). Con coefficienti interi e primo coefficiente 1, le radici intere vanno cercate tra i divisori del termine noto.</p>
<h3>Esempio svolto</h3><p>Scomponi x³ − 7x + 6. Provo x = 1: 1 − 7 + 6 = 0, quindi divido per x − 1. I coefficienti sono 1, 0, −7, 6 (lo zero è il termine in x², che manca).</p>
<p class="f">1&nbsp;&nbsp;0&nbsp;&nbsp;−7&nbsp;&nbsp;6<br>abbasso 1 → 0 + 1 = 1 → −7 + 1 = −6 → 6 − 6 = 0<br>Quoziente: x² + x − 6 = (x + 3)(x − 2)<br><b>x³ − 7x + 6 = (x − 1)(x + 3)(x − 2)</b></p>
<p>L'errore tipico è dimenticare lo zero del termine mancante.</p>` },
'alg-10': { min: 12, fonte: 'Allegato C, Algebra. I calcoli si verificano a mano.', html: `
<p>Il logaritmo risponde a una domanda: <b>a quale esponente devo elevare la base per ottenere questo numero?</b></p>
<p class="f">logₐ b = c &nbsp;⇔&nbsp; aᶜ = b</p><p>Esiste solo se a > 0, a ≠ 1 e b > 0.</p>
<h3>Le proprietà</h3><p class="f">log(x · y) = log x + log y<br>log(x / y) = log x − log y<br>log(xⁿ) = n · log x<br>logₐ b = log b / log a</p>
<p>Non esiste una regola per log(x + y): è l'errore più comune.</p>
<h3>Dove lo usi già: i decibel</h3><p>Guadagni e attenuazioni si moltiplicano; in decibel si sommano, proprio grazie alla prima proprietà.</p>
<p class="f">G = 10 · log₁₀(P₂ / P₁)</p><p>Raddoppiare la potenza vale circa 3 dB, moltiplicarla per 10 vale 10 dB.</p>
<h3>Esempio svolto</h3><p>Un segnale di 2 W attraversa un amplificatore da 20 dB e un cavo che perde 3 dB. Il guadagno totale è 20 − 3 = 17 dB.</p>
<p class="f">P₂ = 2 · 10^(17/10) ≈ 2 · 50,1 ≈ <b>100 W</b></p>
<p>A mente: 20 dB = 100 volte, −3 dB ≈ metà. 2 · 100 / 2 = 100 W.</p>` },
'tri-1': { min: 12, fonte: 'Allegato C, Trigonometria piana. I calcoli si verificano a mano.', html: `
<p>Prendi una circonferenza di raggio 1 e un punto P che la percorre. L'angolo α parte dall'asse x e gira in senso antiorario.</p>
<svg viewBox="0 0 300 210" role="img" aria-label="Circonferenza di raggio 1: il coseno è l'ascissa di P, il seno è l'ordinata"><g fill="none" stroke="var(--linea)" stroke-width="1.5"><circle cx="140" cy="105" r="85"/><path d="M35 105H262M140 8V202"/></g><path d="M140 105L200 45" stroke="var(--ink)" stroke-width="2.5"/><path d="M140 105H200" stroke="var(--blu)" stroke-width="5"/><path d="M200 105V45" stroke="var(--rotta)" stroke-width="5"/><circle cx="200" cy="45" r="5" fill="var(--ink)"/><path d="M164 105A24 24 0 0 0 157 88" fill="none" stroke="var(--ink)" stroke-width="1.5"/><g fill="var(--ink)" font-size="14"><text x="208" y="42">P</text><text x="168" y="97">α</text><text x="207" y="82">sen α</text><text x="150" y="124">cos α</text><text x="252" y="122">x</text><text x="147" y="18">y</text></g></svg>
<p>Il <b>coseno</b> è l'ascissa di P, il <b>seno</b> è l'ordinata. La tangente è il loro rapporto.</p>
<h3>Relazioni fondamentali</h3><p class="f">sen²α + cos²α = 1<br>tan α = sen α / cos α, con cos α ≠ 0</p><p>La prima è il teorema di Pitagora nel triangolo della figura.</p>
<h3>Valori da sapere</h3><div class="tab"><table><tr><th>α</th><th>rad</th><th>sen</th><th>cos</th><th>tan</th></tr><tr><td>30°</td><td>π/6</td><td>1/2</td><td>√3/2</td><td>√3/3</td></tr><tr><td>45°</td><td>π/4</td><td>√2/2</td><td>√2/2</td><td>1</td></tr><tr><td>60°</td><td>π/3</td><td>√3/2</td><td>1/2</td><td>√3</td></tr></table></div>
<h3>Segni</h3><p>Seguono le coordinate di P: primo quadrante tutto positivo; nel secondo è negativo il coseno; nel terzo entrambi; nel quarto è negativo il seno.</p>
<h3>Esempio svolto</h3><p>cos α = −12/13 e α è nel secondo quadrante. Trova seno e tangente.</p>
<p class="f">sen²α = 1 − 144/169 = 25/169<br>nel 2° quadrante il seno è positivo: <b>sen α = 5/13</b><br><b>tan α = −5/12</b></p>` },
'cir-1': { min: 14, fonte: 'Riscontro: Pozar, Microwave Engineering (teoria delle linee); Sedra e Smith, Microelectronic Circuits.', html: `
<p>Lo stesso filo può essere «solo un filo» oppure una linea di trasmissione. Dipende da quanto è lungo <b>rispetto alla lunghezza d'onda</b> del segnale.</p>
<p class="f">λ = v / f &nbsp;&nbsp;(nel vuoto v = c ≈ 3 · 10⁸ m/s)</p>
<h3>Parametri concentrati</h3><p>Se il circuito è molto più piccolo di λ, tensioni e correnti cambiano nello stesso istante in tutto il componente. Resistenze, induttori e condensatori si trattano come punti e valgono le leggi di Kirchhoff:</p>
<ul><li><b>ai nodi</b>, la somma delle correnti entranti è uguale a quella delle uscenti;</li><li><b>alle maglie</b>, la somma delle tensioni è zero.</li></ul>
<p>In regime sinusoidale ogni elemento ha un'impedenza:</p><p class="f">Z_R = R &nbsp;&nbsp; Z_L = j2πfL &nbsp;&nbsp; Z_C = 1/(j2πfC)</p>
<h3>Parametri distribuiti</h3><p>Se la lunghezza è confrontabile con λ (soglia pratica: oltre λ/10), il segnale impiega un tempo non trascurabile a percorrere la linea. La linea si descrive allora come tanti trattini in cascata, ciascuno con R, L, C e G <b>per unità di lunghezza</b>. Senza perdite:</p>
<p class="f">Z₀ = √(L/C)</p><p>È l'impedenza caratteristica: non dipende da quanto è lunga la linea.</p>
<h3>Esempio svolto</h3><p>Un cavo di 1,5 m è «corto»? Supponiamo che il segnale viaggi a 2 · 10⁸ m/s.</p>
<p class="f">A 400 Hz: λ = 500 km → parametri concentrati<br>A 1 GHz: λ = 20 cm → il cavo è lungo 7,5 λ → <b>parametri distribuiti</b></p>
<p>Lo stesso cavo è un semplice collegamento per l'alimentazione a 400 Hz e una linea da adattare per un segnale radio.</p>
<h3>Per il tema</h3><p>Una scaletta solida: criterio di λ, modello concentrato con Kirchhoff, limiti del modello, modello distribuito con R, L, C, G, impedenza caratteristica, esempio di bordo.</p>` },
'ant-1': { min: 14, fonte: 'Riscontro: IEEE Std 145 (definizioni); Balanis, Antenna Theory.', html: `
<p>Un'antenna trasforma un segnale guidato in un'onda che si propaga nello spazio, e viceversa. Non crea potenza: la <b>concentra</b> in certe direzioni.</p>
<svg viewBox="0 0 320 170" role="img" aria-label="Diagramma di radiazione con lobo principale, lobi secondari e lobo posteriore"><path d="M20 85H305" stroke="var(--linea)" stroke-width="1.5"/><path d="M110 85C150 30 262 38 278 85C262 132 150 140 110 85Z" fill="var(--rotta)" opacity=".85"/><path d="M110 85C108 50 122 30 134 28C142 44 130 66 110 85ZM110 85C108 120 122 140 134 142C142 126 130 104 110 85ZM110 85C94 72 72 74 66 85C72 96 94 98 110 85Z" fill="var(--blu)"/><circle cx="110" cy="85" r="4" fill="var(--ink)"/><g fill="var(--ink)" font-size="13"><text x="196" y="30">lobo principale</text><text x="16" y="24">lobi secondari</text><text x="12" y="122">lobo posteriore</text></g></svg>
<h3>Direttività, efficienza, guadagno</h3><p>La <b>direttività</b> D confronta l'intensità di radiazione massima con quella media su tutte le direzioni. L'<b>efficienza</b> η dice quanta della potenza fornita viene davvero irradiata. Il <b>guadagno</b> tiene conto di entrambe:</p>
<p class="f">G = η · D</p><p>Si esprime in dBi, cioè rispetto all'antenna isotropa, un riferimento ideale che irradia uguale ovunque.</p>
<h3>Larghezza del fascio</h3><p>È l'angolo tra i due punti in cui la potenza scende a metà, cioè di 3 dB. Fascio stretto significa direttività alta.</p>
<h3>Area efficace</h3><p>In ricezione conta quanta potenza l'antenna cattura dall'onda:</p><p class="f">G = 4πA / λ²</p><p>A parità di area, frequenze più alte danno più guadagno: ecco perché i radar di bordo, con poco spazio a disposizione, lavorano a microonde.</p>
<h3>Resistenza d'irradiazione</h3><p>È la resistenza equivalente che dissiperebbe la stessa potenza che l'antenna irradia. Per un dipolo a mezz'onda vale circa 73 Ω.</p>
<h3>Potenza irradiata</h3><p class="f">EIRP = P · G</p>
<h3>Esempio svolto</h3><p>Antenna con area efficace 0,05 m² a 10 GHz, trasmettitore da 100 W.</p>
<p class="f">λ = 3 · 10⁸ / 10¹⁰ = 0,03 m<br>G = 4π · 0,05 / 0,0009 ≈ 698 → <b>28,4 dBi</b><br>EIRP ≈ 100 · 698 ≈ <b>70 kW</b></p>
<p>I 70 kW non sono potenza reale: sono quella che servirebbe a un'isotropa per ottenere lo stesso effetto nella direzione del fascio.</p>` },
};
