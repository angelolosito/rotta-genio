// Lezioni brevi, da sostituire man mano con le guide complete: 10-15 minuti di lettura. Contenuto HTML scritto da noi.
export const LEZIONI = {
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
