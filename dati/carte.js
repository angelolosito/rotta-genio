// argomento | domanda | risposta. L'id è argomento + numero d'ordine: aggiungi sempre in fondo a ogni argomento.
const T = `
alg-1|aᵐ · aⁿ = ?|aᵐ⁺ⁿ: stessa base, si sommano gli esponenti
alg-1|a⁻ⁿ = ?|1/aⁿ, con a ≠ 0
alg-1|Differenza tra −3² e (−3)²|−9 e 9: senza parentesi il quadrato non tocca il segno
alg-2|(a + b)(a − b) = ?|a² − b²
alg-2|(a ± b)² = ?|a² ± 2ab + b²
alg-2|Teorema del resto|Il resto di P(x) diviso (x − a) è P(a)
alg-2|a³ + b³ = ?|(a + b)(a² − ab + b²)
alg-3|Come si trovano le condizioni di esistenza?|Si scompone il denominatore e si pone ogni fattore diverso da zero
alg-3|Cosa si può semplificare in una frazione?|Solo i fattori comuni, mai gli addendi
alg-3|Due resistenze in parallelo|R₁R₂ / (R₁ + R₂)
alg-4|Quando si inverte il verso di una disequazione?|Quando si moltiplica o divide per un numero negativo
alg-4|Resta 0 = 5 oppure 0 = 0: che equazione è?|0 = 5 impossibile, 0 = 0 indeterminata
alg-4|Perché non si toglie il denominatore in una disequazione fratta?|Non se ne conosce il segno, quindi non si sa se invertire il verso
alg-5|Formula risolutiva di ax² + bx + c = 0|x = (−b ± √(b² − 4ac)) / 2a
alg-5|Somma e prodotto delle radici|Somma = −b/a, prodotto = c/a
alg-5|I tre casi del discriminante|Positivo: due soluzioni. Zero: una doppia. Negativo: nessuna reale
alg-5|Trinomio con a > 0: dove è negativo?|Tra le due radici, se esistono
alg-6|Come si risolve una biquadratica?|Si pone t = x², si risolve in t, poi si torna a x
alg-10|Definizione di logₐ b|L'esponente da dare ad a per ottenere b (a > 0, a ≠ 1, b > 0)
alg-10|log(a/b) = ?|log a − log b
alg-10|log(aⁿ) = ?|n · log a
alg-10|Cambio di base|logₐ b = log b / log a
alg-10|Rapporto di potenze in dB|10 · log₁₀(P₂/P₁). Doppio ≈ +3 dB, dieci volte = +10 dB
alg-12|Somma di n termini in progressione aritmetica|S = n · (a₁ + aₙ) / 2
alg-12|Termine generale di una progressione geometrica|aₙ = a₁ · qⁿ⁻¹
tri-1|Relazione fondamentale della goniometria|sen²α + cos²α = 1
tri-1|sen, cos, tan di 45°|√2/2, √2/2, 1
tri-1|sen, cos, tan di 30°|1/2, √3/2, √3/3
tri-1|Da gradi a radianti|Si moltiplica per π/180
tri-3|sen 2α = ?|2 sen α cos α
tri-3|cos(α + β) = ?|cos α cos β − sen α sen β
tri-5|Teorema del coseno|a² = b² + c² − 2bc cos α
tri-5|Teorema dei seni|a/sen α = b/sen β = c/sen γ = 2R
geo-4|Secondo teorema di Euclide|L'altezza sull'ipotenusa è media proporzionale tra le proiezioni dei cateti: h² = p · q
geo-7|Volume di cono e piramide|Area di base · altezza / 3
ana-1|Condizione di perpendicolarità tra rette|m₁ · m₂ = −1
ana-4|Ascissa del vertice di y = ax² + bx + c|x = −b / 2a
cir-1|Quando usare i parametri concentrati?|Quando il circuito è molto più piccolo di λ (regola pratica: sotto λ/10)
cir-1|Leggi di Kirchhoff|Nodi: somma delle correnti = 0. Maglie: somma delle tensioni = 0
cir-1|Impedenza caratteristica di una linea senza perdite|Z₀ = √(L/C), con L e C per unità di lunghezza
cir-1|Reattanza induttiva e capacitiva|X_L = 2πfL cresce con f; X_C = 1/(2πfC) cala con f
cir-2|Fattore di merito e banda|Q = f₀ / B
cir-2|Condizione di Barkhausen|Guadagno d'anello di modulo 1 e fase multipla di 360°
cir-2|Frequenza di risonanza|f₀ = 1 / (2π√(LC))
cir-2|Impedenza a f₀ in serie e in parallelo|Serie minima, parallelo massima
cir-2|Q di un circuito serie|2πf₀L / R
cir-2|Colpitts e Hartley|Colpitts: partitore di condensatori. Hartley: partitore induttivo
cir-3|Perché il quarzo è stabile?|È un risonatore piezoelettrico con Q altissimo: la frequenza cambia pochissimo
cir-3|Effetto piezoelettrico diretto e inverso|Diretto: deformazione → tensione. Inverso: tensione → deformazione
cir-3|XO, TCXO, OCXO|Quarzo semplice; compensato in temperatura; in forno a temperatura costante
cir-3|Sintetizzatore PLL|f uscita = N · f riferimento: cambi N e cambi canale
cir-4|Angoli di conduzione A, B, C|A 360°, B 180°, C meno di 180°
cir-4|Rendimenti teorici massimi|A: 25% (50% con trasformatore). B: 78,5%. C: verso il 100%
cir-4|Distorsione di incrocio|Gradino vicino allo zero in classe B: nessun transistor ha superato la soglia
cir-4|Quando si usa la classe C?|A banda stretta, con carico risonante, per segnali ad ampiezza costante
cir-5|TWT in una riga|Amplificatore a microonde a banda larga: il fascio cede energia all'onda in una struttura a onda lenta
cir-5|Klystron in una riga|Tubo a microonde a modulazione di velocità: gli elettroni si raggruppano tra le cavità
cir-5|Magnetron in una riga|Oscillatore di potenza a campi incrociati: compatto, ma con fase casuale
cir-5|Chi amplifica e chi oscilla?|Klystron e TWT amplificano, il magnetron oscilla
sem-1|A cosa serve lo Zener?|A stabilizzare una tensione, lavorando in breakdown inverso
sem-1|Tipo N e tipo P|N: drogante pentavalente, maggioritari elettroni. P: trivalente, maggioritari lacune
sem-1|Zona di svuotamento|Fascia attorno alla giunzione senza portatori mobili, con ioni fissi e campo elettrico
sem-1|Effetto Zener ed effetto valanga|Zener: campo intenso, sotto circa 5 V. Valanga: urti a catena, sopra circa 6 V
sem-2|Le tre zone del BJT|Interdizione: aperto. Attiva: amplifica. Saturazione: chiuso
sem-2|α, β e il loro legame|α = I_C/I_E, β = I_C/I_B, β = α/(1 − α)
sem-2|Perché la base è sottile e poco drogata?|Per ridurre le ricombinazioni: quasi tutti gli elettroni arrivano al collettore
sem-3|Arricchimento e svuotamento|Arricchimento: spento a V_GS = 0. Svuotamento: acceso a V_GS = 0
sem-3|Potenza dinamica CMOS|P = C · V² · f
sem-3|Saturazione: BJT e MOSFET|BJT: interruttore chiuso. MOSFET: zona a corrente costante, dove amplifica
sem-3|Vantaggio della CMOS|Assorbimento statico quasi nullo: consuma soprattutto in commutazione
cem-1|λ, f e c|λ = c / f. A 300 MHz, 1 m
cem-3|Attenuazione di spazio libero|(4πR/λ)²: cresce con il quadrato di distanza e frequenza
ant-1|Direttività|Intensità di radiazione massima rispetto alla media su tutte le direzioni
ant-1|Guadagno e area efficace|G = 4πA / λ²
ant-1|EIRP|Potenza trasmessa · guadagno: quella che dovrebbe irradiare un'isotropa per lo stesso effetto
ant-1|dBi|Guadagno in decibel rispetto all'antenna isotropa
ant-2|Resistenza del dipolo a λ/2|Circa 73 Ω
ant-4|Come si punta un phased array?|Con uno sfasamento progressivo tra gli elementi, senza parti in movimento
lin-2|ROS dal coefficiente di riflessione|(1 + |Γ|) / (1 − |Γ|)
mod-2|Regola di Carson|B ≈ 2(Δf + f_m)
sis-2|Distanza radar|R = c · t / 2
sis-2|Portata non ambigua|c / (2 · PRF)
sis-3|FLIR|Forward Looking Infrared: forma immagini dalla radiazione infrarossa
sis-3|IRST|Infrared Search and Track: cerca e insegue in modo passivo le sorgenti infrarosse
nav-1|VOR|VHF Omnidirectional Range: dà la radiale confrontando due segnali a 30 Hz. Banda 108-117,95 MHz
nav-1|TACAN|Tactical Air Navigation: azimut e distanza in banda UHF
nav-2|ILS|Instrument Landing System: localizzatore (laterale) e glide path (verticale)
nav-2|MLS|Microwave Landing System: guida di precisione a microonde
nav-3|Perché servono 4 satelliti?|Tre coordinate più l'errore dell'orologio del ricevitore
ew-1|Le tre aree della guerra elettronica|Supporto, attacco e protezione elettronica
ret-4|I 7 livelli ISO-OSI dal basso|Fisico, collegamento, rete, trasporto, sessione, presentazione, applicazione
log-4|MTBF e MTTR|Tempo medio tra guasti e tempo medio di riparazione
log-4|Disponibilità intrinseca|MTBF / (MTBF + MTTR)
sic-1|Obblighi non delegabili del datore di lavoro|Valutazione dei rischi con DVR e designazione dell'RSPP (art. 17 D.Lgs. 81/08)
sic-2|DUVRI|Documento unico di valutazione dei rischi da interferenze, art. 26 D.Lgs. 81/08
`;
const n = {};
export const CARTE = T.trim().split('\n').map((r) => { const [arg, f, ...x] = r.split('|'); n[arg] = (n[arg] || 0) + 1; return { id: `${arg}.${n[arg]}`, arg, f, r: x.join('|') }; });
