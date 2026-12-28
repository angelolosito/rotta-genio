// Albero delle materie dall'Allegato C (edizione "anno 2025"). Gli id sono stabili: non cambiarli, i progressi ci si appoggiano.
// Riga: id | nome | sessioni previste | punti da saper spiegare
const T = `
#mat|Matematica
##Algebra
alg-1|Numeri relativi, monomi e polinomi|2|Regole dei segni e proprietà delle potenze;Grado e operazioni con i monomi;Somma e prodotto di polinomi
alg-2|Prodotti notevoli, Ruffini e scomposizioni|3|Quadrato e cubo di un binomio, somma per differenza;Regola di Ruffini e teorema del resto;Raccoglimento e trinomio speciale
alg-3|Frazioni algebriche|2|Condizioni di esistenza;Semplificazione;Somma e prodotto di frazioni algebriche
alg-4|Equazioni e disequazioni di 1° grado|2|Principi di equivalenza;Equazioni determinate, indeterminate, impossibili;Quando si inverte il verso di una disequazione
alg-5|Equazioni e disequazioni di 2° grado|3|Formula risolutiva e discriminante;Somma e prodotto delle radici;Segno del trinomio e parabola
alg-6|Equazioni di grado superiore riducibili|2|Biquadratiche;Scomposizione e annullamento del prodotto;Equazioni binomie
alg-7|Sistemi di equazioni|2|Sostituzione, riduzione e Cramer;Sistema determinato, indeterminato, impossibile;Sistemi di 2° grado
alg-8|Radicali|2|Proprietà invariantiva;Trasporto dentro e fuori dal segno di radice;Razionalizzazione
alg-9|Moduli|1|Definizione di valore assoluto;Equazioni con moduli;Disequazioni con moduli
alg-10|Logaritmi|3|Definizione e condizioni di esistenza;Proprietà dei logaritmi;Cambiamento di base e decibel
alg-11|Equazioni esponenziali e logaritmiche|3|Riduzione alla stessa base;Sostituzione di variabile;Controllo delle condizioni di esistenza
alg-12|Progressioni aritmetiche e geometriche|2|Termine generale;Somma dei primi n termini;Differenza tra ragione aritmetica e geometrica
alg-13|Problemi di 1° e 2° grado|2|Scelta dell'incognita;Dal testo all'equazione;Accettabilità delle soluzioni
##Trigonometria
tri-1|Funzioni goniometriche e relazioni fondamentali|3|Seno, coseno e tangente sulla circonferenza;Relazioni fondamentali;Valori notevoli e radianti
tri-2|Archi associati|2|Angoli supplementari, opposti, complementari;Riduzione al primo quadrante;Segni nei quadranti
tri-3|Formule di addizione, duplicazione e divisione|3|Seno e coseno di una somma;Formule di duplicazione;Formule di bisezione
tri-4|Equazioni e disequazioni goniometriche|3|Equazioni elementari e periodicità;Equazioni lineari in seno e coseno;Disequazioni sulla circonferenza
tri-5|Teoremi dei seni, del coseno, delle tangenti e di Briggs|2|Teorema dei seni;Teorema del coseno;Quando usare ciascun teorema
tri-6|Risoluzione dei triangoli|2|Triangoli rettangoli;I casi dei triangoli qualunque;Area con due lati e l'angolo compreso
##Geometria piana e solida
geo-1|Triangoli|2|Criteri di congruenza;Somma degli angoli interni;Altezze, mediane, bisettrici, assi
geo-2|Poligoni e parallelogrammi|2|Proprietà dei parallelogrammi;Rettangolo, rombo, quadrato;Somma degli angoli di un poligono
geo-3|Circonferenza e cerchio|2|Corde, archi e tangenti;Angoli al centro e alla circonferenza;Lunghezza e area
geo-4|Teoremi di Pitagora ed Euclide|2|Teorema di Pitagora;Primo teorema di Euclide;Secondo teorema di Euclide
geo-5|Similitudine e teorema di Talete|2|Teorema di Talete;Criteri di similitudine;Rapporto tra perimetri e aree
geo-6|Poliedri e figure di rotazione|2|Prismi e piramidi;Cilindro, cono, sfera;Relazione di Eulero
geo-7|Superfici e volumi|2|Superfici laterali e totali;Volumi di prisma, piramide, cilindro, cono;Superficie e volume della sfera
##Geometria analitica
ana-1|Retta e coefficiente angolare|2|Equazione implicita ed esplicita;Coefficiente angolare;Parallelismo e perpendicolarità
ana-2|Fasci di rette|1|Fascio proprio;Fascio improprio;Retta del fascio che soddisfa una condizione
ana-3|Circonferenza|2|Equazione, centro e raggio;Condizioni sul raggio;Circonferenza per tre punti
ana-4|Parabola|2|Vertice, asse, fuoco e direttrice;Concavità;Parabola per punti dati
ana-5|Ellisse|2|Semiassi e fuochi;Eccentricità;Equazione canonica
ana-6|Iperbole|2|Fuochi e asintoti;Eccentricità;Iperbole equilatera
ana-7|Intersezioni e tangenza|2|Sistema retta e conica;Discriminante e posizione reciproca;Rette tangenti da un punto
#ele|Cultura tecnico-professionale
##Teoria dei circuiti
cir-1|Parametri concentrati e distribuiti|3|Quando il circuito è piccolo rispetto alla lunghezza d'onda;Leggi di Kirchhoff e impedenza;Resistenza, induttanza, capacità e conduttanza per unità di lunghezza
cir-2|Circuiti oscillatori e fattore di merito|3|Risonanza serie e parallelo;Fattore di merito e banda passante;Condizione di Barkhausen
cir-3|Oscillatori a quarzo|2|Effetto piezoelettrico;Circuito equivalente del quarzo;Perché il quarzo è stabile
cir-4|Amplificatori in classe A, B e C|3|Angolo di conduzione;Rendimento e distorsione;Impieghi tipici di ogni classe
cir-5|Klystron, Magnetron e TWT|3|Modulazione di velocità nel klystron;Campi incrociati nel magnetron;Struttura a onda lenta della TWT e banda larga
##Semiconduttori
sem-1|Diodi a giunzione e Zener|3|Giunzione PN e zona di svuotamento;Polarizzazione diretta e inversa;Zener come stabilizzatore
sem-2|Transistori BJT|3|Regioni di funzionamento;Guadagno di corrente;Il BJT come amplificatore e interruttore
sem-3|FET, MOSFET e CMOS|3|Controllo in tensione;MOSFET ad arricchimento e svuotamento;Perché la CMOS consuma poco a riposo
sem-4|Circuiti integrati|2|Integrati analogici e digitali;Scala di integrazione;Vantaggi per l'avionica
sem-5|Display elettronici di bordo|2|Dal CRT al cristallo liquido;HUD e display multifunzione;Leggibilità e ridondanza
##Campo elettromagnetico
cem-1|Onda e campo elettromagnetico|3|Campi E e H e direzione di propagazione;Frequenza e lunghezza d'onda;Densità di potenza
cem-2|Polarizzazione|2|Lineare, circolare, ellittica;Perdita per disadattamento di polarizzazione;Esempi di impiego
cem-3|Propagazione libera e guidata|3|Attenuazione di spazio libero;Onda di superficie, ionosferica, in visibilità;Guide d'onda e frequenza di taglio
##Antenne
ant-1|Parametri delle antenne|3|Direttività, guadagno ed efficienza;Diagramma di radiazione e lobi;Area efficace e resistenza d'irradiazione
ant-2|Antenne lineari: monopolo e dipolo|2|Dipolo a mezz'onda;Monopolo e piano di massa;Diagramma a ciambella
ant-3|Antenne ad apertura|2|Trombe e paraboloidi;Guadagno e area dell'apertura;Larghezza del fascio
ant-4|Array e phased array|3|Principio di sovrapposizione;Sfasamento e puntamento elettronico;Lobi secondari e di reticolo
##Linee e collegamenti
lin-1|Linee di trasmissione|3|Impedenza caratteristica;Attenuazione;Cavo coassiale e guida d'onda
lin-2|Onda progressiva, stazionaria e adattamento|3|Coefficiente di riflessione;Rapporto d'onda stazionaria;Tecniche di adattamento
lin-3|Ponte radio|3|Modello del collegamento;Bilancio di potenza;Margine di fading e visibilità ottica
##Modulazioni e multiplazione
mod-1|Modulazione di ampiezza|2|Portante e bande laterali;Indice di modulazione;DSB e SSB
mod-2|Modulazione di frequenza e di fase|3|Deviazione di frequenza e indice;Regola di Carson;Confronto con AM
mod-3|Modulazioni a impulsi|2|PAM, PWM e PPM;Campionamento;PCM
mod-4|Multiplazione FDM, TDM e CDM|2|Divisione di frequenza;Divisione di tempo;Divisione di codice
mod-5|Spettro espanso|2|Frequency hopping;Sequenza diretta;Resistenza a disturbo e intercettazione
##Sistemi di bordo e di terra
sis-1|Comunicazioni voce e dati|3|Bande HF, VHF e UHF;Catena di una comunicazione di bordo;Data link: principi generali da fonti aperte
sis-2|Radar|4|Misura di distanza e PRF;Equazione del radar;Effetto Doppler;Portata non ambigua e risoluzione
sis-3|FLIR e IRST|3|Emissione infrarossa e finestre atmosferiche;FLIR: immagine;IRST: ricerca e inseguimento passivi
##Navigazione
nav-1|VOR e TACAN|3|Radiale e confronto di fase del VOR;Azimut e distanza del TACAN;VORTAC e bande di frequenza
nav-2|ILS e MLS|3|Localizzatore;Sentiero di discesa;Differenze tra ILS e MLS
nav-3|Navigazione satellitare e GPS|3|Pseudodistanze e quattro satelliti;Segmenti del sistema;Errori e DOP
nav-4|Navigazione inerziale|2|Accelerometri e giroscopi;Deriva;Integrazione con il GPS
nav-5|Autopilota|2|Anello di controllo;Smorzamento e mantenimento;Accoppiamento con le radioassistenze
##Guerra elettronica
ew-1|Supporto elettronico|2|Intercettare, identificare, localizzare;Ricevitori di allarme radar;Differenza da intelligence
ew-2|Attacco elettronico|2|Disturbo di rumore;Inganno;Mezzi attivi e passivi
ew-3|Protezione elettronica e autoprotezione|2|Misure di protezione del radar;Chaff e flare;Catena di autoprotezione
##Informatica e reti
ret-1|Reti mobili di ultima generazione|2|Struttura cellulare;Dal 4G al 5G;Latenza, banda e densità
ret-2|Sistema operativo, file system e memorie|3|Compiti del sistema operativo;File system;Gerarchia delle memorie
ret-3|Programmazione e linguaggi|2|Compilato e interpretato;Strutture di controllo;Esempi di linguaggi
ret-4|Modello ISO-OSI|3|I sette livelli;Incapsulamento;Confronto con TCP/IP
ret-5|Protocolli IP, TCP e UDP|3|Indirizzamento IP;Affidabilità del TCP;Quando conviene UDP
ret-6|Internet, intranet, LAN e WAN|2|Estensione delle reti;Intranet ed extranet;Apparati: switch e router
##Logistica dell'Aeronautica Militare
log-1|Acquisizione, gestione e dismissione dei mezzi|3|Ciclo di vita del sistema;Gestione del materiale speciale aeronautico;Dismissione
log-2|Supporto logistico integrato|2|Definizione e scopo;Elementi del supporto;Costo del ciclo di vita
log-3|Organizzazione manutentiva|2|Livelli tecnici;Manutenzione preventiva e correttiva;Ruolo dei reparti
log-4|Affidabilità, manutenibilità, disponibilità|3|MTBF e tasso di guasto;MTTR;Disponibilità
log-5|Aeronavigabilità e normativa tecnica|3|Concetto di aeronavigabilità;Aeronavigabilità iniziale e continua;Autorità e norme pubbliche
log-6|Controllo di configurazione e inconvenienti|2|Perché si controlla la configurazione;Gestione delle modifiche;Segnalazione degli inconvenienti
log-7|Pubblicazioni tecniche e modulistica|2|Libretto rapporti di volo;Libretti di identità;Schede identità accessori
##Sicurezza sul lavoro
sic-1|D.Lgs. 81/08: figure e responsabilità|2|Datore di lavoro, dirigente, preposto;RSPP, medico competente, RLS;Obblighi del lavoratore
sic-2|DVR e DUVRI|2|Contenuto del DVR;Obblighi non delegabili;Quando serve il DUVRI
#ing|Inglese B1
##Allenamento
ing-1|Tempi verbali|0|Present simple e continuous;Past simple e present perfect;Futuri
ing-2|Modali, condizionali e passivo|0|Must, have to, should;Primo e secondo condizionale;Forma passiva
ing-3|Preposizioni, confronti e connettivi|0|Preposizioni di tempo e luogo;Comparativi e superlativi;Although, because, so
ing-4|Lessico aviation|0|Parti del velivolo;Manutenzione;Aeroporto
ing-5|Comprensione|0|Idea principale;Dettagli;Significato dal contesto
`;
export const MATERIE = [], ARG = {};
let m, b;
for (const r of T.trim().split('\n')) {
  if (r.startsWith('##')) m.blocchi.push(b = { nome: r.slice(2), arg: [] });
  else if (r[0] === '#') { const [id, nome] = r.slice(1).split('|'); MATERIE.push(m = { id, nome, blocchi: [] }); }
  else { const [id, nome, n, p] = r.split('|'); b.arg.push(id); ARG[id] = { id, nome, sess: +n, punti: p.split(';'), mat: m.id, blocco: b.nome }; }
}
export const CODE = { mat: [], ele: [], ing: [] };
for (const a of Object.values(ARG)) CODE[a.mat].push(a.id);
