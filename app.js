const FIREBASE_URL="https://chemie-sync-b1a5f-default-rtdb.europe-west1.firebasedatabase.app";
const BETAV="d019a4ab";
const F=[["Aluminium (III) + Sauerstoff (II)","Al2O3"],["Kohlenstoff (IV) + Sauerstoff (II)","CO2"],["Magnesium (II) + Chlor (I)","MgCl2"],["Stickstoff (III) + Wasserstoff (I)","NH3"],["Phosphor (III) + Chlor (I)","PCl3"],["Schwefel (II) + Sauerstoff (II)","SO"],["Bor (III) + Chlor (I)","BCl3"],["Aluminium (III) + Schwefel (II)","Al2S3"],["Calcium (II) + Sauerstoff (II)","CaO"],["Kohlenstoff (IV) + Chlor (I)","CCl4"],["Phosphor (III) + Sauerstoff (II)","P2O3"],["Silicium (IV) + Fluor (I)","SiF4"],["Kohlenstoff (IV) + Schwefel (II)","CS2"],["Kalium (I) + Sauerstoff (II)","K2O"],
["Natrium (I) + Chlor (I)","NaCl"],["Kalium (I) + Chlor (I)","KCl"],["Calcium (II) + Chlor (I)","CaCl2"],["Magnesium (II) + Sauerstoff (II)","MgO"],["Aluminium (III) + Chlor (I)","AlCl3"],["Aluminium (III) + Fluor (I)","AlF3"],["Natrium (I) + Sauerstoff (II)","Na2O"],["Lithium (I) + Sauerstoff (II)","Li2O"],["Wasserstoff (I) + Sauerstoff (II)","H2O"],["Wasserstoff (I) + Schwefel (II)","H2S"],["Wasserstoff (I) + Chlor (I)","HCl"],["Kohlenstoff (IV) + Wasserstoff (I)","CH4"],["Silicium (IV) + Sauerstoff (II)","SiO2"],["Stickstoff (III) + Chlor (I)","NCl3"],["Phosphor (III) + Wasserstoff (I)","PH3"],["Magnesium (II) + Stickstoff (III)","Mg3N2"],["Calcium (II) + Stickstoff (III)","Ca3N2"],["Aluminium (III) + Stickstoff (III)","AlN"],["Barium (II) + Chlor (I)","BaCl2"],["Calcium (II) + Schwefel (II)","CaS"],["Natrium (I) + Schwefel (II)","Na2S"],["Bor (III) + Sauerstoff (II)","B2O3"],["Silicium (IV) + Wasserstoff (I)","SiH4"],["Magnesium (II) + Fluor (I)","MgF2"],["Eisen (Nebengruppe, II) + Sauerstoff (II)","FeO"],["Kupfer (Nebengruppe, II) + Chlor (I)","CuCl2"],["Zink (Nebengruppe, II) + Schwefel (II)","ZnS"],["Eisen (III) + Sauerstoff (II)","Fe2O3"],["Lithium (I) + Stickstoff (III)","Li3N"],["Kohlenstoff (IV) + Fluor (I)","CF4"],["Silicium (IV) + Kohlenstoff (IV)","SiC"],["Phosphor (V) + Sauerstoff (II)","P2O5"]];
const N=[["N₂O₅","Distickstoffpentaoxid"],["CO₂","Kohlenstoffdioxid"],["CO","Kohlenstoffmonooxid"],["SiC","Siliciummonocarbid"],["H₂S","Diwasserstoffmonosulfid"],["NH₃","Stickstofftrihydrid"],["PCl₅","Phosphorpentachlorid"],["H₂O₂","Diwasserstoffdioxid"],["SO₃","Schwefeltrioxid"],["CCl₄","Kohlenstofftetrachlorid"],["I₂O₅","Diiodpentaoxid"],["HBr","Wasserstoffmonobromid"],["N₂O₄","Distickstofftetraoxid"],["CS₂","Kohlenstoffdisulfid"],["P₂O₃","Diphosphortrioxid"],
["SO₂","Schwefeldioxid"],["NO₂","Stickstoffdioxid"],["NO","Stickstoffmonooxid"],["N₂O","Distickstoffmonooxid"],["P₂O₅","Diphosphorpentaoxid"],["SiO₂","Siliciumdioxid"],["CH₄","Kohlenstofftetrahydrid"],["SiH₄","Siliciumtetrahydrid"],["PH₃","Phosphortrihydrid"],["NCl₃","Stickstofftrichlorid"],["SF₆","Schwefelhexafluorid"],["PCl₃","Phosphortrichlorid"],["BCl₃","Bortrichlorid"],["H₂O","Diwasserstoffmonooxid"],["HCl","Wasserstoffmonochlorid"],["HF","Wasserstoffmonofluorid"],["CF₄","Kohlenstofftetrafluorid"],["SCl₂","Schwefeldichlorid"],["N₂O₃","Distickstofftrioxid"],["OF₂","Sauerstoffdifluorid"],["SiCl₄","Siliciumtetrachlorid"],["B₂O₃","Dibortrioxid"],["NI₃","Stickstofftriiodid"],["Al₂O₃","Dialuminiumtrioxid"],["CBr₄","Kohlenstofftetrabromid"],["P₂S₅","Diphosphorpentasulfid"],["ClO₂","Chlordioxid"],["SeO₂","Selendioxid"],["Si₃N₄","Trisiliciumtetranitrid"]];
const A=[["⁷₃Li",7,3],["¹⁴₇N",14,7],["¹⁹₉F",19,9],["²³₁₁Na",23,11],["²⁴₁₂Mg",24,12],["²⁷₁₃Al",27,13],["³¹₁₅P",31,15],["³²₁₆S",32,16],["³⁵₁₇Cl",35,17],["³⁷₁₇Cl",37,17],["³⁹₁₉K",39,19],["⁴⁰₂₀Ca",40,20],["¹²₆C",12,6],["¹³₆C",13,6],["¹⁴₆C",14,6],["¹⁶₈O",16,8],["⁴₂He",4,2],["¹₁H",1,1],["²₁H",2,1],["³₁H",3,1],["⁹₄Be",9,4],["¹¹₅B",11,5],["²⁰₁₀Ne",20,10],["²⁸₁₄Si",28,14],["⁴⁰₁₈Ar",40,18],["⁵⁶₂₆Fe",56,26],["⁶³₂₉Cu",63,29],["⁶⁴₃₀Zn",64,30],["⁷⁹₃₅Br",79,35],["¹²⁷₅₃I",127,53],["¹⁹⁷₇₉Au",197,79],["²⁰⁷₈₂Pb",207,82],["²³⁵₉₂U",235,92],["²³⁸₉₂U",238,92]];
const W=[["Mit welchem Nachweis zeigt man <b>Sauerstoff</b>?",["glimmspanprobe","glimmspan"],"Glimmspanprobe","Holzspan…"],["Mit welchem Nachweis zeigt man <b>Wasserstoff</b>?",["knallgasprobe","knallgas"],"Knallgasprobe","Es macht Plopp…"],["Mit welchem Nachweis zeigt man <b>Kohlenstoffdioxid</b>?",["kalkwasserprobe","kalkwasser"],"Kalkwasserprobe","Wird trüb…"],["Womit weist man <b>Wasser</b> nach?",["watesmopapier","watesmo","watesmoprobe"],"Watesmo-Papier","Spezialpapier…"],
["Ein glimmender Span <b>flammt auf</b>. Welches Gas ist im Reagenzglas?",["sauerstoff","o2"],"Sauerstoff","Brennen braucht …"],["Beim Anzünden macht es <b>„Plopp“</b>. Welches Gas war im Reagenzglas?",["wasserstoff","h2"],"Wasserstoff","Knallgas …"],["Kalkwasser wird <b>milchig-trüb</b>. Welches Gas wurde eingeleitet?",["kohlenstoffdioxid","co2","kohlendioxid"],"Kohlenstoffdioxid","Das Gas, das wir ausatmen"],["Watesmo-Papier wird <b>blau</b>. Welcher Stoff ist nachgewiesen?",["wasser","h2o"],"Wasser","Ganz einfach …"],
["Welche Farbe zeigt Universalindikator in einer <b>sauren</b> Lösung?",["rot"],"rot","Wie Essig-Warnung"],["Welche Farbe zeigt Universalindikator in einer <b>neutralen</b> Lösung?",["gruen"],"grün","Wasser"],["Welche Farbe zeigt Universalindikator in einer <b>alkalischen</b> Lösung?",["blau"],"blau","Seifenlösung"],["Universalindikator wird <b>rot</b>. Die Lösung ist …",["sauer"],"sauer","Essig"],["Universalindikator wird <b>blau</b>. Die Lösung ist …",["alkalisch","basisch"],"alkalisch","Seife"],
["Wie nennt man Farbstoffe, die je nach Lösung die Farbe wechseln?",["indikator","indikatoren"],"Indikatoren","Universal…"],["Nenne ein Metall, das magnetisierbar ist.",["eisen","nickel","cobalt","kobalt","fe","ni","co"],"Eisen, Nickel oder Cobalt","Fe-Ni-Co"],["Welches Wasser leitet den Strom <b>nicht</b>: Leitungswasser oder destilliertes Wasser?",["destilliertes","destilliertes wasser","destilliert"],"destilliertes Wasser","Ohne gelöste Stoffe"]];
const E=[["H","Wasserstoff",1,1],["He","Helium",8,1],["Li","Lithium",1,2],["Be","Beryllium",2,2],["B","Bor",3,2],["C","Kohlenstoff",4,2],["N","Stickstoff",5,2],["O","Sauerstoff",6,2],["F","Fluor",7,2],["Ne","Neon",8,2],["Na","Natrium",1,3],["Mg","Magnesium",2,3],["Al","Aluminium",3,3],["Si","Silicium",4,3],["P","Phosphor",5,3],["S","Schwefel",6,3],["Cl","Chlor",7,3],["Ar","Argon",8,3],["K","Kalium",1,4],["Ca","Calcium",2,4],["Ga","Gallium",3,4],["Ge","Germanium",4,4],["As","Arsen",5,4],["Se","Selen",6,4],["Br","Brom",7,4],["Kr","Krypton",8,4],["Rb","Rubidium",1,5],["Sr","Strontium",2,5],["In","Indium",3,5],["Sn","Zinn",4,5],["Sb","Antimon",5,5],["Te","Tellur",6,5],["I","Iod",7,5],["Xe","Xenon",8,5],["Cs","Caesium",1,6],["Ba","Barium",2,6],["Tl","Thallium",3,6],["Pb","Blei",4,6],["Bi","Bismut",5,6],["Po","Polonium",6,6],["At","Astat",7,6],["Rn","Radon",8,6]];
const XS=[["Fe","Eisen"],["Cu","Kupfer"],["Zn","Zink"],["Ag","Silber"],["Au","Gold"],["Hg","Quecksilber"],["Ni","Nickel"],["Co","Cobalt"],["Pt","Platin"],["Mn","Mangan"],["Cr","Chrom"],["Ti","Titan"],["U","Uran"]];
const Q={
'0':[["Was ist ein physikalischer Vorgang?",["Wasser gefriert","Papier verbrennt","Eisen rostet"],0,"Nur der Zustand ändert sich, es entsteht kein neuer Stoff."],
 ["Woran erkennt man eine chemische Reaktion?",["Der Stoff wird kleiner","Es entstehen neue Stoffe mit neuen Eigenschaften","Der Stoff wird wärmer"],1,"Neuer Stoff = Chemie."],
 ["Was bedeutet Synthese?",["Untersuchung eines Stoffes","Herstellung eines Stoffes","Trennung eines Gemisches"],1,"Analyse = untersuchen, Synthese = herstellen."]],
'1':[["Universalindikator wird blau. Die Lösung ist …",["sauer","neutral","alkalisch"],2,"sauer rot – neutral grün – alkalisch blau."],
 ["Welcher Nachweis zeigt Kohlenstoffdioxid?",["Glimmspanprobe","Kalkwasserprobe","Knallgasprobe"],1,"Kalkwasser wird trüb/milchig."],
 ["Ein glimmender Span flammt auf. Welches Gas ist im Glas?",["Wasserstoff","Sauerstoff","Kohlenstoffdioxid"],1,"Glimmspanprobe = Sauerstoff."],
 ["Welche drei Metalle sind magnetisierbar?",["Eisen, Nickel, Cobalt","Eisen, Kupfer, Zink","Aluminium, Nickel, Gold"],0,"Fe – Ni – Co."],
 ["Watesmo-Papier färbt sich bei Wasser …",["rot","blau","schwarz"],1,"Weiß → blau."]],
'2':[["Ein Element ist ein Reinstoff, der …",["sich in Elemente zerlegen lässt","sich nicht weiter zerlegen lässt","aus Ionen besteht"],1,"Verbindungen lassen sich zerlegen, Elemente nicht."],
 ["Brom: Smp −7 °C, Sdp 59 °C. Bei Raumtemperatur ist es …",["fest","flüssig","gasförmig"],1,"RT liegt zwischen Smp und Sdp."],
 ["Die Halogene stehen in Hauptgruppe …",["I","VII","VIII"],1,"VII = Halogene, VIII = Edelgase."],
 ["Warum ist Metall verformbar?",["Die Atome sind weich","Atomschichten verschieben sich und halten durch ungerichtete Kräfte zusammen","Metalle bestehen aus Molekülen"],1,"Ungerichtete Anziehungskräfte in alle Richtungen."],
 ["Welches Molekül ist ein Verbindungsmolekül?",["O₂","S₈","H₂O"],2,"Verschiedene Atomsorten = Verbindungsmolekül."],
 ["Wie heißt N₂O₅?",["Distickstoffpentaoxid","Stickstoffpentaoxid","Dinitrogenoxid"],0,"di + penta + oxid."],
 ["Al (III) und O (II) ergeben …",["AlO","Al₃O₂","Al₂O₃"],2,"Kreuzschema: Bindigkeiten über Kreuz."],
 ["Wie heißt CO richtig?",["Monokohlenstoffmonooxid","Kohlenstoffmonooxid","Kohlenstoffoxid"],1,"„mono“ nie beim ersten Element."]],
'3':[["Was stellte sich Dalton unter einem Atom vor?",["Kern und Hülle","eine unteilbare Kugel","eine Wolke aus Elektronen"],1,"Dalton 1808: massive, unteilbare Kugel."],
 ["Rutherford: Fast alle α-Teilchen gehen durch die Goldfolie. Das zeigt:",["Atome sind massiv","Atome sind größtenteils leer","Gold ist flüssig"],1,"Winziger Kern, große, fast leere Hülle."],
 ["Wie viele Neutronen hat ²⁷₁₃Al?",["13","14","27"],1,"27 − 13 = 14."],
 ["Isotope unterscheiden sich in der Zahl der …",["Protonen","Elektronen","Neutronen"],2,"Gleiche Protonenzahl, andere Neutronenzahl."],
 ["Die Ordnungszahl gibt an …",["die Zahl der Protonen","die Masse","die Zahl der Neutronen"],0,"Ordnungszahl = Protonen = Elektronen."]],
'4':[["Flamme über einem Kreis bedeutet …",["entzündbar","brandfördernd","explosiv"],1,"Nur Flamme = entzündbar."],
 ["Welche Bunsenbrennerflamme ist am heißesten?",["gelb, leuchtend","blau, rauschend","beide gleich"],1,"Luftzufuhr offen = heißeste Flamme."],
 ["Ein Reagenzglas füllt man höchstens …",["bis oben","zur Hälfte","zu einem Drittel"],2,"Max. 1/3, Öffnung nie auf Personen."]]};
const C=[["Was ist Chemie?", "Die Naturwissenschaft, die sich mit <b>Stoffen</b>, ihren <b>Eigenschaften</b> und <b>Stoffänderungen</b> beschäftigt."], ["Physikalischer Vorgang vs. chemische Reaktion?", "Physikalisch: nur der <b>Zustand</b> ändert sich (z. B. Eis schmilzt).<br>Chemisch: es entstehen <b>neue Stoffe mit neuen Eigenschaften</b> (z. B. Holz verbrennt)."], ["Nenne die drei Aufgaben der Chemie.", "1. Analyse von Stoffen<br>2. Synthese (Herstellung) von Stoffen<br>3. Beschreiben von Energieumsätzen"], ["Wie riecht man im Chemieunterricht richtig?", "Nur „chemisch riechen“: mit der Hand vorsichtig <b>zufächeln</b>. Geschmacksproben sind <b>verboten</b>."], ["Welche Stoffeigenschaften erkennt man mit den Sinnen?", "Geruch, Klang, Oberfläche/Beschaffenheit/Verformbarkeit, Farbe, Aggregatzustand, Glanz."], ["Was sind Indikatoren?", "Farbstoffe, die in sauren, neutralen und alkalischen Lösungen <b>unterschiedliche Farben</b> annehmen."], ["Universalindikator: Farben?", "sauer → <b>rot</b> (Essigsäure)<br>neutral → <b>grün</b> (Wasser)<br>alkalisch → <b>blau</b> (Seifenlösung)"], ["Welche Stoffe sind magnetisierbar?", "<b>Eisen, Nickel, Cobalt</b> (Fe, Ni, Co)"], ["Leitet Wasser den elektrischen Strom?", "Leitungswasser: <b>ja</b>.<br>Destilliertes Wasser: <b>nein</b>."], ["Was passiert bei der Schmelz- bzw. Siedetemperatur?", "Schmelztemperatur: fest → flüssig<br>Siedetemperatur: flüssig → gasförmig"], ["Wovon hängt die Löslichkeit ab? Beispiel?", "Vom <b>Lösungsmittel</b>. Öl löst sich in Benzin, aber nicht in Wasser."], ["Glimmspanprobe: Wofür? Ergebnis?", "Nachweis von <b>Sauerstoff</b>: ein glimmender Holzspan <b>flammt auf</b>."], ["Knallgasprobe: Wofür? Ergebnis?", "Nachweis von <b>Wasserstoff</b>: Wasserstoff-Luft-Gemisch (Knallgas) an der Flamme → <b>„Plopp“</b>/Pfeifen."], ["Kalkwasserprobe: Wofür? Ergebnis?", "Nachweis von <b>Kohlenstoffdioxid</b>: klares Kalkwasser wird <b>trüb, milchig-weiß</b>."], ["Watesmo-Papier: Wofür? Ergebnis?", "Nachweis von <b>Wasser</b>: weißes Papier färbt sich <b>blau</b>."], ["Element – Definition + Beispiel", "Reinstoff, der sich <b>nicht</b> in andere Stoffe zerlegen lässt. Z. B. Wasserstoff, Gold."], ["Verbindung – Definition + Beispiel", "Reinstoff, der sich in die <b>Elemente zerlegen</b> lässt. Z. B. Wasser → Wasserstoff + Sauerstoff."], ["Regel für Elementsymbole?", "1 oder 2 Buchstaben, weltweit gleich; der erste groß, der <b>zweite immer klein</b> (Na, Cl)."], ["Metalle vs. Nichtmetalle (4 Unterschiede)", "Metalle: hohe Dichte, hohe Smp/Sdp, Glanz, leiten Wärme + Strom (≈ 80 % der Elemente).<br>Nichtmetalle: meist geringe Dichte, niedrige Smp/Sdp, kein Glanz, leiten meist nicht."], ["Was sind Halbmetalle?", "Elemente mit Eigenschaften von <b>Metallen und Nichtmetallen</b> (z. B. Silicium, Germanium)."], ["Wie bestimmt man den Aggregatzustand bei RT?", "Temperaturstrahl: RT < Smp → fest; Smp < RT < Sdp → flüssig; RT > Sdp → gasförmig."], ["Brom: Smp −7 °C, Sdp 59 °C. Zustand bei RT?", "<b>Flüssig</b>, denn RT (≈ 20 °C) liegt zwischen −7 °C und 59 °C."], ["PSE: Periode, Gruppe?", "Periode = <b>Zeile</b> (1–7), beginnt mit Alkalimetall, endet mit Edelgas.<br>Gruppe = <b>Spalte</b>, Elemente mit ähnlichen Eigenschaften."], ["Namen der Hauptgruppen I–VIII", "I Alkalimetalle · II Erdalkalimetalle · III Bor-Gruppe · IV Kohlenstoff-Gruppe · V Stickstoff-Gruppe · VI Chalkogene · VII Halogene · VIII Edelgase"], ["Was stehen im PSE-Kästchen von Kohlenstoff (12,0 / 6 / C)?", "12,0 = (relative) <b>Atommasse</b> in u<br>6 = <b>Ordnungszahl</b><br>C = <b>Elementsymbol</b>, darunter Elementname"], ["4 Eigenschaften der Metalle", "Wärmeleitfähigkeit, elektrische Leitfähigkeit, metallischer Glanz, mechanische Verformbarkeit."], ["Was ist ein Metallgitter?", "Metallatome ordnen sich im festen Zustand in großen <b>Atomverbänden</b> regelmäßig an. Zwischen ihnen wirken <b>ungerichtete</b> Anziehungskräfte (in alle Richtungen)."], ["Warum leiten Metalle Wärme?", "Die Atome schwingen auf ihren Gitterplätzen. Beim Erhitzen schwingen sie schneller, stoßen an Nachbarn und geben die Energie weiter."], ["Warum sind Metalle verformbar?", "Atomschichten werden aneinander <b>vorbeigeschoben</b>, halten aber wegen der <b>ungerichteten</b> Anziehungskräfte zusammen."], ["In welchen 3 Formen kommen Nichtmetalle vor?", "1. Atomverbände (Diamant)<br>2. Moleküle (Element- und Verbindungsmoleküle)<br>3. Einzelne Atome (Edelgase)"], ["Elementmolekül vs. Verbindungsmolekül", "Elementmolekül: aus <b>gleichen</b> Atomen (O₂, S₈, P₄).<br>Verbindungsmolekül: aus <b>verschiedenen</b> Atomen (H₂O, NH₃)."], ["Welche Elemente sind zweiatomig? (Merkwort)", "<b>HONClBrIF</b>: H₂, O₂, N₂, Cl₂, Br₂, I₂, F₂"], ["Warum liegen Edelgase einzeln (atomar) vor?", "Sie gehen <b>keine Verbindungen</b> ein (Bindigkeit 0)."], ["Was ist ein Index, was ein Koeffizient?", "Index (tiefgestellt): Anzahl gleicher Atome <b>im Molekül</b>.<br>Koeffizient (davor): Anzahl der <b>Moleküle</b>. Eine 1 schreibt man nie."], ["Was bedeutet 4 NH₃?", "4 Ammoniak-Moleküle, jedes aus 1 Stickstoffatom und 3 Wasserstoffatomen."], ["Kugelmodell-Farben?", "H weiß · C schwarz · N blau · O rot · S gelb · Cl grün"], ["Griechische Zahlwörter 1–6", "1 mono · 2 di · 3 tri · 4 tetra · 5 penta · 6 hexa"], ["Endungen: O, H, C, P, S, N an 2. Stelle?", "O → -oxid · H → -hydrid · C → -carbid · P → -phosphid · S → -sulfid · N → -nitrid"], ["Wichtige Ausnahme bei „mono“?", "„mono“ wird beim <b>ersten</b> Element <b>nie</b> geschrieben: CO = Kohlenstoffmonooxid."], ["Benenne: N₂O₅, SiC, H₂S", "Distickstoffpentaoxid · Siliciummonocarbid · Diwasserstoffmonosulfid"], ["Was gibt die Bindigkeit an?", "Wie viele <b>Wasserstoffatome</b> ein Atom binden oder ersetzen kann. H ist I-bindig, O ist II-bindig."], ["Bindigkeit in den Hauptgruppen I–VIII", "I – II – III – IV – III – II – I – 0<br>Nebengruppen: II (wenn nichts angegeben)"], ["Kreuzschema: Al + O", "Al<sup>III</sup> O<sup>II</sup> → über Kreuz → <b>Al₂O₃</b>"], ["Kreuzschema: C (IV) + O. Was nicht vergessen?", "C₂O₄ → <b>kürzen!</b> → <b>CO₂</b>"], ["Dalton-Modell: Wie sieht ein Atom aus?", "Eine <b>massive, unteilbare Kugel</b>. Alle Atome eines Elements sind gleich (Masse, Volumen)."], ["Daltons 5 Grundannahmen (Kurzform)", "1. Atome unteilbar<br>2. Atome eines Elements gleich<br>3. so viele Atomsorten wie Elemente<br>4. Atome werden weder erzeugt noch vernichtet<br>5. bei Reaktionen neu angeordnet in festem Zahlenverhältnis"], ["Rutherford-Versuch: Aufbau", "Radium (α-Quelle) im Bleiblock → positiv geladene α-Teilchen → dünne <b>Goldfolie</b> → ringförmiger <b>Leuchtschirm</b>."], ["Rutherford: Beobachtung + Erklärung", "Fast alle α-Teilchen gehen durch, wenige werden abgelenkt/zurückgeworfen.<br>→ Winziger, positiver, schwerer <b>Kern</b> + große, fast leere, negative <b>Hülle</b>."], ["Protonen, Neutronen, Elektronen: Ladung, Masse, Ort", "p⁺: +1, 1 u, Kern<br>n: 0, 1 u, Kern<br>e⁻: −1, ≈ 0 u, Hülle"], ["Ordnungszahl und Massenzahl?", "Ordnungszahl = Protonen = Elektronen.<br>Massenzahl = Protonen + Neutronen (Nukleonen)."], ["Wie viele p⁺, e⁻, n hat ³¹₁₅P?", "15 Protonen, 15 Elektronen, 31 − 15 = <b>16 Neutronen</b>"], ["Was sind Isotope?", "Atome mit gleicher Protonenzahl (gleiches Element), aber <b>unterschiedlicher Neutronenzahl</b> → verschiedene Massenzahlen. Z. B. ¹²C, ¹³C, ¹⁴C."], ["GHS-Piktogramme: Flamme / Flamme über Kreis / Totenkopf?", "Flamme: entzündbar · Flamme über Kreis: brandfördernd · Totenkopf: akut giftig"], ["GHS: Ätzwirkung / Ausrufezeichen / Bombe / Baum+Fisch?", "ätzend · gesundheitsschädlich/reizend · explosiv · umweltgefährlich"], ["Bunsenbrenner: leuchtende vs. rauschende Flamme", "Luftzufuhr zu: gelb, leuchtend, rußt, kühler.<br>Luftzufuhr offen: blau, rauschend, <b>am heißesten</b>."], ["5 Regeln im Chemie-Fachraum", "Schutzbrille, Haare zusammen, nicht essen/trinken, Reagenzglas max. 1/3 füllen und Öffnung nie auf Personen, Not-Aus/Feuerlöscher/Augendusche kennen."]];
(function(){
'use strict';
const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const norm=s=>String(s).toLowerCase().replace(/[\s\-–_.,;:!?„“"'()]/g,'').replace(/[₀-₉]/g,d=>'0123456789'['₀₁₂₃₄₅₆₇₈₉'.indexOf(d)]).replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss');
const unsub=v=>String(v).replace(/\s/g,'').replace(/[₀-₉]/g,d=>'0123456789'['₀₁₂₃₄₅₆₇₈₉'.indexOf(d)]);
const sub=f=>f.replace(/(\d+)/g,'<sub>$1</sub>');
const escH=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rnd=n=>Math.floor(Math.random()*n);

/* ================= Speicherstand (lokal) ================= */
const KEY='chem8b-v1', SKEY='chem8b-sync';
const blank=()=>({ts:0,ix:false,gaps:[],quiz:{},cards:{done:[],queue:null,miss:[]},tr:{stats:{},mist:[]},test:{cur:{},runs:[]},fold:{}});
let S=blank();
function readLocal(){try{const r=JSON.parse(localStorage.getItem(KEY));if(r&&typeof r==='object'){const b=blank();S=Object.assign(b,r);S.cards=Object.assign(b.cards,r.cards||{});S.tr=Object.assign(blank().tr,r.tr||{});S.test=Object.assign(blank().test,r.test||{});if(!Array.isArray(S.cards.miss))S.cards.miss=[];if(!S.fold||typeof S.fold!=='object')S.fold={}}}catch(e){}}
readLocal();
function writeLocal(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
let lastSig='';const sig=()=>{const t=S.ts;S.ts=0;const j=JSON.stringify(S);S.ts=t;return j};
lastSig=sig();
let BETA=false;const solOn=()=>!(BETA&&S.settings&&S.settings.sol===false);
const solBanner=()=>solOn()?'':'<p class="tester">Lösungen sind gerade <b>ausgeschaltet</b> (Speicherstand → Tester-Einstellungen). Antworten werden gespeichert, aber nicht ausgewertet.</p>';
function save(){const g=sig();if(g===lastSig)return;lastSig=g;S.ts=Date.now();writeLocal();Sync.later()}

/* ================= Reiter ================= */
function showTab(t){if(!$('#'+t))return;if(document.body.classList.contains('tlock')&&t!=='test'){const b=$('.tbar');if(b){b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),500)}return}$$('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));$$('section.tab').forEach(s=>s.classList.toggle('on',s.id===t));try{history.replaceState(null,'','#'+t)}catch(e){};window.scrollTo(0,0)}
$$('nav button').forEach(b=>b.addEventListener('click',()=>showTab(b.dataset.t)));
const h0=location.hash.slice(1);if(h0&&$('#'+h0)&&$('#'+h0).classList.contains('tab'))showTab(h0);

/* ================= Zusammenfassung: Interaktiv-Modus ================= */
const sw=$('#ixsw');
function setIx(on,store){document.body.classList.toggle('ix',on);sw.setAttribute('aria-pressed',on?'true':'false');$('#ixstate').textContent=on?'an':'aus';if(store){S.ix=on;save()}}
sw.addEventListener('click',()=>setIx(!document.body.classList.contains('ix'),true));
setIx(!!S.ix,false);

const gaps=$$('#sum b').filter(b=>!b.closest('.panel,.ixbar,svg,th')&&b.textContent.trim().length>1&&!/[:?]\s*$/.test(b.textContent.trim())&&!(b.parentElement.tagName==='TD'&&b.parentElement.cellIndex===0&&b.parentElement.textContent.trim()===b.textContent.trim()));
function gapProg(){const o=gaps.filter(b=>b.classList.contains('open')).length;$('#gp').style.width=(100*o/gaps.length)+'%';$('#gt').textContent=o+' von '+gaps.length+' aufgedeckt'}
function gapSave(){S.gaps=gaps.map((g,j)=>g.classList.contains('open')?j:-1).filter(j=>j>=0);save();gapProg()}
gaps.forEach((b,i)=>{b.classList.add('gap');if(S.gaps.includes(i))b.classList.add('open');b.addEventListener('click',()=>{if(!document.body.classList.contains('ix'))return;b.classList.toggle('open');gapSave()})});
$('#gopen').onclick=()=>{gaps.forEach(b=>b.classList.add('open'));gapSave()};
$('#gclose').onclick=()=>{gaps.forEach(b=>b.classList.remove('open'));gapSave()};
gapProg();

/* Mini-Quizze */
function renderQuiz(el){const key=el.dataset.q;const st=S.quiz[key]||{};el.innerHTML='<h4>Mini-Quiz <small>'+el.dataset.title+'</small></h4>'+solBanner();
 const sc=document.createElement('p');sc.className='small';
 const upd=()=>{const a=Object.keys(st).length,r=Object.keys(st).filter(k=>st[k]===Q[key][k][2]).length;sc.textContent=a?(solOn()?r+' von '+a+' richtig ('+Q[key].length+' Fragen)':a+' von '+Q[key].length+' beantwortet'):(Q[key].length+' Fragen')};
 Q[key].forEach(([q,opts,ok,why],qi)=>{const w=document.createElement('div');w.className='qq';w.innerHTML='<p>'+q+'</p>';const fb=document.createElement('div');fb.className='fb';
  const mark=()=>{if(st[qi]==null)return;const bs=$$('.opt',w);if(!solOn()){bs[st[qi]].classList.add('pick');fb.textContent='Antwort gespeichert.';return}bs[ok].classList.add('ok');if(st[qi]!==ok)bs[st[qi]].classList.add('no');fb.innerHTML=(st[qi]===ok?'✔ Richtig! ':'✘ Leider falsch. ')+why};
  opts.forEach((o,i)=>{const b=document.createElement('button');b.className='opt';b.type='button';b.innerHTML=o;b.onclick=()=>{if(st[qi]!=null)return;st[qi]=i;S.quiz[key]=st;if(i===ok)earn(1);save();mark();upd()};w.appendChild(b)});
  w.appendChild(fb);el.appendChild(w);mark()});
 el.appendChild(sc);upd();
 const r=document.createElement('div');r.className='row';const rb=document.createElement('button');rb.className='btn';rb.type='button';rb.textContent='Quiz zurücksetzen';rb.onclick=()=>{delete S.quiz[key];save();renderQuiz(el)};r.appendChild(rb);el.appendChild(r)}
$$('.quiz').forEach(renderQuiz);

/* ---------- Baukasten: Temperatur ---------- */
(function(){const el=$('[data-w=temp]');if(!el)return;
 const L=[['Wasserstoff',-259,-253],['Chlor',-101,-34],['Brom',-7,59],['Wasser',0,100],['Schwefel',115,445],['Magnesium',650,1090],['Eisen',1538,2862]];
 el.innerHTML='<h4>Temperatur-Schieber <small>Schieb die Temperatur und schau, was mit den Stoffen passiert.</small></h4><div class="big"><output id="tv">20</output> °C</div><input type="range" id="tr" min="-273" max="3000" value="20" aria-label="Temperatur in Grad Celsius"><div class="row"><button class="btn" data-t="-200">−200 °C</button><button class="btn" data-t="20">Raumtemperatur</button><button class="btn" data-t="100">100 °C</button><button class="btn" data-t="1000">1000 °C</button></div><div class="chips" id="tc"></div><p class="small">Blau = fest · Grün = flüssig · Rot = gasförmig</p>';
 const tr=$('#tr',el),tv=$('#tv',el),tc=$('#tc',el);
 const upd=()=>{const t=+tr.value;tv.textContent=t;tc.innerHTML=L.map(([n,m,s])=>{const k=t<m?'s':t<s?'l':'g';return '<span class="chip '+k+'">'+n+': '+({s:'fest',l:'flüssig',g:'gasförmig'})[k]+'</span>'}).join('')};
 tr.oninput=upd;$$('[data-t]',el).forEach(b=>b.onclick=()=>{tr.value=b.dataset.t;upd()});upd()})();

/* ---------- Baukasten: Indikator ---------- */
(function(){const el=$('[data-w=ind]');if(!el)return;
 const L=[['Essig','s'],['Zitronensaft','s'],['Cola','s'],['destilliertes Wasser','n'],['Leitungswasser','n'],['Zuckerwasser','n'],['Seifenlösung','a'],['Backpulver-Lösung','a'],['Natronlauge','a']];
 const C={s:['#e2553f','sauer → rot'],n:['#2f9e73','neutral → grün'],a:['#3d6fb6','alkalisch → blau']};
 el.innerHTML='<h4>Indikator-Labor <small>Gib Universalindikator in eine Flüssigkeit.</small></h4><div class="row" style="align-items:flex-end"><div class="tube"><i id="ic" style="background:#f3efe4"></i></div><div><div class="big" id="it" style="font-size:24px">Wähle eine Flüssigkeit</div></div></div><div class="row" id="ib"></div>';
 const ib=$('#ib',el);L.forEach(([n,k])=>{const b=document.createElement('button');b.className='btn';b.type='button';b.textContent=n;b.onclick=()=>{$('#ic',el).style.background=C[k][0];$('#it',el).textContent=n+': '+C[k][1]};ib.appendChild(b)})})();

/* ---------- Baukasten: Kreuzschema ---------- */
(function(){const el=$('[data-w=kreuz]');if(!el)return;
 const A=[['H','Wasserstoff',1],['Li','Lithium',1],['Na','Natrium',1],['K','Kalium',1],['Mg','Magnesium',2],['Ca','Calcium',2],['Ba','Barium',2],['Al','Aluminium',3],['B','Bor',3],['C','Kohlenstoff',4],['Si','Silicium',4],['N','Stickstoff',3],['P','Phosphor',3],['S','Schwefel',2],['Ne','Neon',0]];
 const B=[['O','Sauerstoff',2,'oxid'],['S','Schwefel',2,'sulfid'],['N','Stickstoff',3,'nitrid'],['Cl','Chlor',1,'chlorid'],['F','Fluor',1,'fluorid'],['Br','Brom',1,'bromid'],['I','Iod',1,'iodid'],['H','Wasserstoff',1,'hydrid'],['C','Kohlenstoff',4,'carbid'],['P','Phosphor',3,'phosphid']];
 const R=['0','I','II','III','IV'],G=['','mono','di','tri','tetra','penta','hexa'];
 const opt=(l,i)=>l.map((e,j)=>'<option value="'+j+'"'+(j===i?' selected':'')+'>'+e[1]+' ('+R[e[2]]+')</option>').join('');
 el.innerHTML='<h4>Kreuzschema-Baukasten <small>Wähle zwei Elemente – der Baukasten rechnet Schritt für Schritt.</small></h4><div class="row"><select id="ka" aria-label="Erstes Element">'+opt(A,7)+'</select><span style="font-weight:800">+</span><select id="kb" aria-label="Zweites Element">'+opt(B,0)+'</select></div><ol id="ks"></ol>';
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const upd=()=>{const a=A[+$('#ka',el).value],b=B[+$('#kb',el).value],ks=$('#ks',el);
  if(a[2]===0){ks.innerHTML='<li><b>'+a[1]+'</b> ist ein Edelgas (Bindigkeit 0) und geht <b>keine Verbindung</b> ein.</li>';return}
  if(a[0]===b[0]){ks.innerHTML='<li>Zweimal dasselbe Element ergibt keine Verbindung – nimm zwei verschiedene.</li>';return}
  const x=b[2],y=a[2],g=gcd(x,y),i=x/g,j=y/g,fs=(s,n)=>s+(n>1?'<sub>'+n+'</sub>':'');
  let name=(i>1?G[i]:'')+a[1].toLowerCase()+G[j]+b[3];name=name.charAt(0).toUpperCase()+name.slice(1);
  ks.innerHTML='<li>Bindigkeiten drüberschreiben: <b>'+a[0]+'<sup>'+R[a[2]]+'</sup> '+b[0]+'<sup>'+R[b[2]]+'</sup></b></li><li>Über Kreuz als Index: <b>'+a[0]+'<sub>'+x+'</sub>'+b[0]+'<sub>'+y+'</sub></b></li>'+(g>1?'<li>Kürzen durch '+g+': <b>'+fs(a[0],i)+fs(b[0],j)+'</b></li>':'<li>Kürzen geht nicht – passt so.</li>')+'<li>Formel: <span class="big" style="font-size:26px">'+fs(a[0],i)+fs(b[0],j)+'</span> · Name: <b>'+name+'</b></li>'+((a[0]==='H'&&['N','C','P'].includes(b[0]))?'<li class="small">Hinweis: Üblich schreibt man hier das andere Element zuerst (z. B. NH₃).</li>':'')};
 $('#ka',el).onchange=upd;$('#kb',el).onchange=upd;upd()})();

/* ---------- Baukasten: Atom ---------- */
(function(){const el=$('[data-w=atom]');if(!el)return;
 const Z=[null,['H','Wasserstoff',1],['He','Helium',4],['Li','Lithium',7],['Be','Beryllium',9],['B','Bor',11],['C','Kohlenstoff',12],['N','Stickstoff',14],['O','Sauerstoff',16],['F','Fluor',19],['Ne','Neon',20],['Na','Natrium',23],['Mg','Magnesium',24],['Al','Aluminium',27],['Si','Silicium',28],['P','Phosphor',31],['S','Schwefel',32],['Cl','Chlor',35],['Ar','Argon',40],['K','Kalium',39],['Ca','Calcium',40]];
 const v={p:3,n:4,e:3},lim={p:[1,20],n:[0,24],e:[0,22]};
 const ctr=(k,t)=>'<span class="counter">'+t+' <button class="btn" type="button" data-k="'+k+'" data-d="-1" aria-label="'+t+' weniger">−</button><output id="o'+k+'"></output><button class="btn" type="button" data-k="'+k+'" data-d="1" aria-label="'+t+' mehr">+</button></span>';
 el.innerHTML='<h4>Atom-Baukasten <small>Bau dein eigenes Atom aus Protonen, Neutronen und Elektronen.</small></h4><div class="two"><div><div>'+ctr('p','Protonen')+'</div><div>'+ctr('n','Neutronen')+'</div><div>'+ctr('e','Elektronen')+'</div><div id="ai" style="margin-top:8px"></div></div><div class="fig" id="as"></div></div>';
 const draw=()=>{const z=Z[v.p];let s='<svg viewBox="0 0 220 220" width="220" height="220"><circle cx="110" cy="110" r="92" fill="#fff" stroke="#22303a" stroke-width="1.5" stroke-dasharray="4 4"/>';
  const N=v.p+v.n;for(let i=0;i<N;i++){const a=i*2.4,r=6.2*Math.sqrt(i);const x=110+r*Math.cos(a),y=110+r*Math.sin(a);s+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="6" fill="'+((i%2===0&&Math.floor(i/2)<v.p)||(i%2===1&&Math.floor(i/2)>=v.n)?'#e2553f':'#b9b2a4')+'" stroke="#22303a" stroke-width=".8"/>'}
  for(let i=0;i<v.e;i++){const a=2*Math.PI*i/Math.max(v.e,1)-Math.PI/2;s+='<circle cx="'+(110+92*Math.cos(a)).toFixed(1)+'" cy="'+(110+92*Math.sin(a)).toFixed(1)+'" r="6" fill="#3d6fb6" stroke="#22303a" stroke-width=".8"/>'}
  s+='</svg><div class="small">rot = Protonen · grau = Neutronen · blau = Elektronen</div>';$('#as',el).innerHTML=s;
  const A=v.p+v.n,q=v.p-v.e;let iso='';if(A===z[2])iso='Das ist das häufigste Isotop von '+z[1]+'.';else iso='Ein Isotop von '+z[1]+' (häufigstes: Massenzahl '+z[2]+').';
  $('#ai',el).innerHTML='<div class="big"><sup>'+A+'</sup><sub>'+v.p+'</sub>'+z[0]+'</div><p><b>'+z[1]+'</b> · Ordnungszahl '+v.p+' · Massenzahl '+A+'<br>'+(q===0?'Neutrales Atom (gleich viele p⁺ und e⁻).':'<b>Kein neutrales Atom:</b> Ladung '+(q>0?'+':'')+q+' (ein Ion).')+'<br><span class="small">'+iso+'</span></p>'};
 const upd=()=>{['p','n','e'].forEach(k=>$('#o'+k,el).textContent=v[k]);draw()};
 $$('[data-k]',el).forEach(b=>b.onclick=()=>{const k=b.dataset.k;v[k]=Math.min(lim[k][1],Math.max(lim[k][0],v[k]+ +b.dataset.d));upd()});upd()})();

/* ================= Weitere Baukästen (Interaktiv-Modus) ================= */
/* ---------- Physik oder Chemie? ---------- */
(function(){const el=$('[data-w=sort]');if(!el)return;
 const L=[['Eis schmilzt in der Sonne','P'],['Ein Streichholz brennt','C'],['Zucker löst sich in Tee','P'],['Ein Fahrrad rostet','C'],['Wasser verdampft','P'],['Ein Kuchen wird gebacken','C'],['Glas zerbricht','P'],['Magnesium verbrennt zu weißem Pulver','C'],['Butter wird in der Pfanne flüssig','P'],['Milch wird sauer','C']];
 const st=()=>S.quiz.sort||(S.quiz.sort={});
 function render(){const a=st();const done=Object.keys(a).length,ok=Object.keys(a).filter(k=>a[k]===L[k][1]).length;
  el.innerHTML='<h4>Physik oder Chemie? <small>Entscheide bei jedem Vorgang: nur Zustand geändert (Physik) oder neuer Stoff (Chemie)?</small></h4>'+L.map(([t,s],i)=>{const v=a[i];return '<div class="sortrow"><span class="grow">'+t+(v&&solOn()?(' <b style="color:'+(v===s?'var(--green)':'var(--red)')+'">'+(v===s?'✔':'✘ → '+(s==='P'?'Physik':'Chemie'))+'</b>'):'')+'</span><span class="row" style="margin:0"><button class="btn'+(v==='P'?' dark':'')+'" type="button" data-i="'+i+'" data-v="P">Physik</button><button class="btn'+(v==='C'?' dark':'')+'" type="button" data-i="'+i+'" data-v="C">Chemie</button></span></div>'}).join('')+'<p class="small">'+(done?(solOn()?ok+' von '+done+' richtig':done+' beantwortet'):'')+'</p><div class="row"><button class="btn" type="button" id="sr">Nochmal von vorn</button></div>';
  $$('[data-v]',el).forEach(b=>b.onclick=()=>{const a2=st();if(a2[b.dataset.i])return;a2[b.dataset.i]=b.dataset.v;save();render()});
  $('#sr',el).onclick=()=>{S.quiz.sort={};save();render()}}
 render();el._r=render})();

/* ---------- Nachweis-Labor ---------- */
(function(){const el=$('[data-w=nachweis]');if(!el)return;
 const G=['Sauerstoff','Wasserstoff','Kohlenstoffdioxid','Luft'],T=['Glimmspanprobe','Knallgasprobe','Kalkwasserprobe'];
 const R={'Glimmspanprobe':{Sauerstoff:['Der glimmende Span flammt hell auf!','#f4b740',1],Wasserstoff:['Der Span geht aus (eventuell leiser Plopp).','#ddd',0],Kohlenstoffdioxid:['Der Span erlischt sofort.','#ddd',0],Luft:['Der Span glimmt nur weiter – kein Aufflammen.','#ddd',0]},
  'Knallgasprobe':{Sauerstoff:['Nichts Besonderes – kein Plopp.','#ddd',0],Wasserstoff:['„Plopp!“ – Knallgas verpufft.','#e2553f',1],Kohlenstoffdioxid:['Die Flamme erlischt, kein Plopp.','#ddd',0],Luft:['Nichts passiert.','#ddd',0]},
  'Kalkwasserprobe':{Sauerstoff:['Kalkwasser bleibt klar.','#e8f4fb',0],Wasserstoff:['Kalkwasser bleibt klar.','#e8f4fb',0],Kohlenstoffdioxid:['Kalkwasser wird milchig-trüb!','#f2f2f2',1],Luft:['Bleibt fast klar (Luft enthält nur sehr wenig CO₂).','#e8f4fb',0]}};
 const sel=(id,l)=>'<select id="'+id+'">'+l.map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')+'</select>';
 el.innerHTML='<h4>Nachweis-Labor <small>Welches Gas ist im Reagenzglas – und welcher Test zeigt es? Probier alle Kombinationen.</small></h4><div class="row"><label>Gas: '+sel('nwg',G)+'</label><label>Test: '+sel('nwt',T)+'</label><button class="btn green" type="button" id="nwr">Test durchführen</button></div><div class="row" style="align-items:center"><div class="tube"><i id="nwc" style="background:#f3efe4"></i></div><p id="nwx" style="font-weight:700;flex:1 1 200px">Wähle Gas und Test.</p></div>';
 $('#nwr',el).onclick=()=>{const g=G[+$('#nwg',el).value],t=T[+$('#nwt',el).value],[txt,col,pos]=R[t][g];$('#nwc',el).style.background=col;$('#nwx',el).innerHTML=(pos?'<span style="color:var(--green)">Positiv: </span>':'<span style="color:var(--soft)">Negativ: </span>')+txt+(pos?'':' <span class="small">(Dieser Test weist '+({'Glimmspanprobe':'Sauerstoff','Knallgasprobe':'Wasserstoff','Kalkwasserprobe':'Kohlenstoffdioxid'})[t]+' nach.)</span>')}})();

/* ---------- Mini-Periodensystem ---------- */
(function(){const el=$('[data-w=pse]');if(!el)return;
 const Z={H:1,He:2,Li:3,Be:4,B:5,C:6,N:7,O:8,F:9,Ne:10,Na:11,Mg:12,Al:13,Si:14,P:15,S:16,Cl:17,Ar:18,K:19,Ca:20,Ga:31,Ge:32,As:33,Se:34,Br:35,Kr:36,Rb:37,Sr:38,In:49,Sn:50,Sb:51,Te:52,I:53,Xe:54,Cs:55,Ba:56,Tl:81,Pb:82,Bi:83,Po:84,At:85,Rn:86};
 const M={H:1.0,He:4.0,Li:6.9,Be:9.0,B:10.8,C:12.0,N:14.0,O:16.0,F:19.0,Ne:20.2,Na:23.0,Mg:24.3,Al:27.0,Si:28.1,P:31.0,S:32.1,Cl:35.5,Ar:39.9,K:39.1,Ca:40.1,Ga:69.7,Ge:72.6,As:74.9,Se:79.0,Br:79.9,Kr:83.8,Rb:85.5,Sr:87.6,In:114.8,Sn:118.7,Sb:121.8,Te:127.6,I:126.9,Xe:131.3,Cs:132.9,Ba:137.3,Tl:204.4,Pb:207.2,Bi:209.0,Po:209,At:210,Rn:222};
 const HM=['B','Si','Ge','As','Sb','Te','At'],NM=['H','He','C','N','O','F','Ne','P','S','Cl','Ar','Se','Br','Kr','I','Xe','Rn'],GAS=['H','He','N','O','F','Ne','Cl','Ar','Kr','Xe','Rn'],LIQ=['Br'];
 const FAM=['','Alkalimetalle','Erdalkalimetalle','Bor-Gruppe','Kohlenstoff-Gruppe','Stickstoff-Gruppe','Chalkogene','Halogene','Edelgase'],BI2={1:1,2:2,3:3,4:4,5:3,6:2,7:1,8:0},R=['','I','II','III','IV','V','VI','VII','VIII'];
 const typ=s=>HM.includes(s)?'h':NM.includes(s)?'n':'m';
 let view='typ';
 function cell(e){const s=e[0];const t=typ(s),st=GAS.includes(s)?'g':LIQ.includes(s)?'l':'s';const bg=view==='typ'?({m:'var(--t2)',h:'var(--t4)',n:'var(--t3)'})[t]:({s:'var(--t2)',l:'var(--t3)',g:'var(--t1)'})[st];
  return '<button class="pc" type="button" data-s="'+s+'" style="grid-column:'+e[2]+';grid-row:'+e[3]+';background:'+bg+'"><i>'+Z[s]+'</i>'+s+'</button>'}
 function render(){el.innerHTML='<h4>Mini-Periodensystem <small>Hauptgruppen I–VIII, Perioden 1–6. Tippe ein Element an.</small></h4><div class="row"><button class="btn'+(view==='typ'?' dark':'')+'" type="button" data-v="typ">Metall / Nichtmetall</button><button class="btn'+(view==='rt'?' dark':'')+'" type="button" data-v="rt">Zustand bei RT</button></div><div class="pse">'+E.map(cell).join('')+'</div><p class="small">'+(view==='typ'?'Blau = Metall · Gelb = Halbmetall · Grün = Nichtmetall':'Blau = fest · Grün = flüssig · Rot = gasförmig (bei ca. 20 °C)')+'</p><div id="pi" class="box tip" style="display:none"></div>';
  $$('[data-v]',el).forEach(b=>b.onclick=()=>{view=b.dataset.v;render()});
  $$('.pc',el).forEach(b=>b.onclick=()=>{const e=E.find(x=>x[0]===b.dataset.s),s=e[0];const pi=$('#pi',el);pi.style.display='block';
   pi.innerHTML='<div class="big" style="font-size:28px">'+s+' · '+e[1]+'</div>Ordnungszahl <b>'+Z[s]+'</b> · Atommasse <b>'+String(M[s]).replace('.',',')+' u</b><br>'+R[e[2]]+'. Hauptgruppe ('+FAM[e[2]]+'), '+e[3]+'. Periode<br>'+({m:'Metall',h:'Halbmetall',n:'Nichtmetall'})[typ(s)]+' · bei RT '+(GAS.includes(s)?'gasförmig':LIQ.includes(s)?'flüssig':'fest')+' · Bindigkeit '+BI2[e[2]]+'<br><span class="small">'+Z[s]+' Protonen und '+Z[s]+' Elektronen</span>';
   pi.scrollIntoView({block:'nearest',behavior:'smooth'})})}
 render()})();

/* ---------- Metallgitter ---------- */
(function(){const el=$('[data-w=gitter]');if(!el)return;
 let atoms='';for(let r=0;r<4;r++)for(let c=0;c<7;c++)atoms+='<circle class="at r'+r+'" cx="'+(30+c*36)+'" cy="'+(30+r*34)+'" r="16"/>';
 el.innerHTML='<h4>Metallgitter <small>Was passiert im Metall beim Hämmern und beim Erhitzen?</small></h4><svg viewBox="0 0 300 150" class="gitter" width="300" height="150"><g class="top">'+atoms.split('</circle>').join('')+'</g></svg><div class="row"><button class="btn" type="button" id="gh">Hämmern</button><button class="btn red" type="button" id="gw">Erhitzen</button></div><p id="gx">Die Metallatome sitzen regelmäßig im Metallgitter und ziehen sich in alle Richtungen an (ungerichtet).</p>';
 const svg=$('svg',el);
 $('#gh',el).onclick=()=>{svg.classList.toggle('shift');$('#gx',el).innerHTML=svg.classList.contains('shift')?'<b>Gehämmert:</b> Die oberen Atomschichten sind verschoben – aber sie halten weiter zusammen, weil die Anziehung in alle Richtungen wirkt. Das Metall verformt sich, statt zu brechen.':'Zurück in der Ausgangslage.'};
 $('#gw',el).onclick=()=>{svg.classList.toggle('hot');$('#gw',el).textContent=svg.classList.contains('hot')?'Abkühlen':'Erhitzen';$('#gx',el).innerHTML=svg.classList.contains('hot')?'<b>Erhitzt:</b> Die Atome schwingen stärker auf ihren Plätzen, stoßen an ihre Nachbarn und geben die Energie weiter – so leitet Metall Wärme.':'Abgekühlt: Die Atome schwingen wieder ruhig.'}})();

/* ---------- Formel-Entschlüssler ---------- */
(function(){const el=$('[data-w=formel]');if(!el)return;
 const COL={H:'#ffffff',C:'#22303a',N:'#3d6fb6',O:'#e2553f',S:'#f4b740',Cl:'#2f9e73',F:'#9fd88a',Br:'#8b3a2e',I:'#6b3fa0',P:'#f08c3a'};
 const NAMES={H:'Wasserstoff',C:'Kohlenstoff',N:'Stickstoff',O:'Sauerstoff',S:'Schwefel',Cl:'Chlor',F:'Fluor',Br:'Brom',I:'Iod',P:'Phosphor',Si:'Silicium',B:'Bor',Al:'Aluminium',Mg:'Magnesium',Na:'Natrium',K:'Kalium',Ca:'Calcium',Li:'Lithium',Fe:'Eisen',Cu:'Kupfer',Zn:'Zink'};
 el.innerHTML='<h4>Formel-Entschlüssler <small>Tippe eine Formel ein, z. B. 3 H2O, 2 CO2 oder 4 NH3.</small></h4><div class="row"><input class="inp" id="fi" value="3 H2O" autocomplete="off" autocapitalize="off" spellcheck="false" style="flex:1 1 180px"><button class="btn green" type="button" id="fb">Zeigen</button></div><div class="row"><button class="btn" type="button" data-f="2 SO2">2 SO₂</button><button class="btn" type="button" data-f="4 NH3">4 NH₃</button><button class="btn" type="button" data-f="2 CCl4">2 CCl₄</button><button class="btn" type="button" data-f="S8">S₈</button></div><div id="fo"></div>';
 function go(){const v=$('#fi',el).value.trim(),m=v.match(/^(\d*)\s*((?:[A-Z][a-z]?\d*)+)$/);const fo=$('#fo',el);
  if(!m){fo.innerHTML='<p class="small" style="color:var(--red)">Das kann ich nicht lesen. Schreib z. B. „3 H2O“ (Großbuchstaben beachten).</p>';return}
  const k=+(m[1]||1),parts=[...m[2].matchAll(/([A-Z][a-z]?)(\d*)/g)].map(x=>[x[1],+(x[2]||1)]);
  if(parts.some(p=>!NAMES[p[0]])){fo.innerHTML='<p class="small" style="color:var(--red)">Unbekanntes Elementsymbol: '+parts.filter(p=>!NAMES[p[0]]).map(p=>p[0]).join(', ')+'</p>';return}
  if(k>8||parts.reduce((a,p)=>a+p[1],0)>12){fo.innerHTML='<p class="small">Das ist zu groß zum Zeichnen – nimm höchstens 8 Moleküle.</p>';return}
  let mol='';for(let i=0;i<k;i++){mol+='<span class="mol">'+parts.map(([s,n])=>('<span class="ball" style="background:'+(COL[s]||'#b9b2a4')+';color:'+(['C','Br','I','N'].includes(s)?'#fff':'#22303a')+'">'+s+'</span>').repeat(n)).join('')+'</span>'}
  const f=parts.map(([s,n])=>s+(n>1?'<sub>'+n+'</sub>':'')).join('');
  fo.innerHTML='<div class="mols">'+mol+'</div><p><b>Koeffizient '+k+'</b> → '+k+' '+(k===1?'Molekül':'Moleküle')+' '+f+'.<br>Jedes Molekül: '+parts.map(([s,n])=>'<b>'+n+'</b> '+NAMES[s]+'-Atom'+(n>1?'e':'')+' (Index '+(n>1?n:'1 – wird nicht geschrieben')+')').join(', ')+'.<br>Insgesamt: '+parts.map(([s,n])=>'<b>'+n*k+'</b> '+s).join(' + ')+' = '+parts.reduce((a,p)=>a+p[1]*k,0)+' Atome.</p>'}
 $('#fb',el).onclick=go;$('#fi',el).onkeydown=e=>{if(e.key==='Enter')go()};$$('[data-f]',el).forEach(b=>b.onclick=()=>{$('#fi',el).value=b.dataset.f;go()});go()})();

/* ---------- Rutherford-Streuversuch ---------- */
(function(){const el=$('[data-w=ruth]');if(!el)return;
 el.innerHTML='<h4>Streuversuch selbst machen <small>Schieß α-Teilchen auf die Goldfolie und zähl mit, was passiert.</small></h4><svg viewBox="0 0 320 170" width="320" height="170" class="ruth"><rect x="0" y="0" width="320" height="170" rx="10" fill="#fff"/><rect x="6" y="70" width="34" height="30" rx="4" fill="#9aa7b0"/><text x="23" y="114" text-anchor="middle" font-size="9" fill="#5d6b74">Quelle</text><rect x="178" y="12" width="8" height="146" fill="#f4d58d"/><text x="182" y="168" text-anchor="middle" font-size="9" fill="#5d6b74">Goldfolie</text><g id="rn"></g><g id="rp"></g></svg><div class="row"><button class="btn" type="button" id="r1">1 Teilchen</button><button class="btn green" type="button" id="r50">50 Teilchen</button><button class="btn" type="button" id="r0">Zurücksetzen</button></div><p id="rc" style="font-weight:700"></p><p class="small" id="rx"></p>';
 const NS='http://www.w3.org/2000/svg',rp=$('#rp',el),rn=$('#rn',el);for(let y=20;y<160;y+=14){const c=document.createElementNS(NS,'circle');c.setAttribute('cx',182);c.setAttribute('cy',y);c.setAttribute('r',1.6);c.setAttribute('fill','#e2553f');rn.appendChild(c)}
 let n={d:0,a:0,z:0};const cnt=()=>{$('#rc',el).textContent='Durchgeflogen: '+n.d+' · abgelenkt: '+n.a+' · zurückgeprallt: '+n.z;const t=n.d+n.a+n.z;$('#rx',el).textContent=t>=30?'Fast alle fliegen durch → das Atom ist fast leer. Die seltenen Abpraller treffen den winzigen, positiven Kern.':''};
 function shoot(){const y0=85,yt=20+Math.random()*130,r=Math.random();const kind=r<0.012?'z':r<0.06?'a':'d';n[kind]++;cnt();
  const p=document.createElementNS(NS,'circle');p.setAttribute('r',3);p.setAttribute('fill',kind==='d'?'#3d6fb6':'#e2553f');rp.appendChild(p);
  const ang=kind==='d'?0:(kind==='a'?(Math.random()<.5?-1:1)*(0.4+Math.random()*0.7):Math.PI-(Math.random()-.5)*0.8);let t=0;const T=60;
  function step(){t++;let x,y;if(t<=T/2){const f=t/(T/2);x=40+f*142;y=y0+(yt-y0)*f}else{const f=(t-T/2)/(T/2);x=182+Math.cos(ang)*f*150;y=yt+Math.sin(ang)*f*150}
   p.setAttribute('cx',x);p.setAttribute('cy',y);if(t<T)requestAnimationFrame(step);else setTimeout(()=>p.remove(),150)}requestAnimationFrame(step)}
 $('#r1',el).onclick=shoot;$('#r50',el).onclick=()=>{for(let i=0;i<50;i++)setTimeout(shoot,i*45)};$('#r0',el).onclick=()=>{n={d:0,a:0,z:0};cnt()};cnt()})();

/* ---------- Piktogramm-Karten ---------- */
(function(){const el=$('[data-w=ghs]');if(!el)return;
 const D='<rect x="14" y="14" width="52" height="52" transform="rotate(45 40 40)" fill="#fff" stroke="#d00" stroke-width="5"/>';
 const P=[['Flamme','entzündbar','<path d="M40,18 C53,33 51,44 47,51 C51,42 45,36 43,32 C43,40 36,44 36,51 C31,44 29,35 40,18 Z" fill="#000"/><rect x="26" y="54" width="28" height="4" fill="#000"/>'],
  ['Flamme über Kreis','brandfördernd (oxidierend)','<circle cx="40" cy="50" r="8" fill="none" stroke="#000" stroke-width="4"/><path d="M40,18 C49,28 48,36 45,41 C47,35 43,31 42,28 C42,34 37,37 37,41 C33,35 32,29 40,18 Z" fill="#000"/><rect x="26" y="60" width="28" height="3" fill="#000"/>'],
  ['Totenkopf','akut giftig','<line x1="26" y1="56" x2="54" y2="44" stroke="#000" stroke-width="4"/><line x1="26" y1="44" x2="54" y2="56" stroke="#000" stroke-width="4"/><circle cx="40" cy="33" r="11" fill="#000"/><circle cx="36" cy="32" r="3" fill="#fff"/><circle cx="44" cy="32" r="3" fill="#fff"/>'],
  ['Ausrufezeichen','gesundheitsschädlich / reizend','<rect x="36" y="20" width="8" height="26" rx="2" fill="#000"/><circle cx="40" cy="55" r="5" fill="#000"/>'],
  ['Explodierende Bombe','explosiv','<circle cx="40" cy="45" r="11" fill="#000"/><path d="M40 20 L42 30 M28 24 L33 33 M52 24 L47 33 M22 36 L30 39 M58 36 L50 39" stroke="#000" stroke-width="3"/>'],
  ['Ätzwirkung','ätzend','<path d="M27 24 L31 24 L31 34 M47 24 L51 24 L51 34" stroke="#000" stroke-width="3" fill="none"/><circle cx="31" cy="40" r="2.5" fill="#000"/><circle cx="51" cy="40" r="2.5" fill="#000"/><rect x="22" y="50" width="16" height="6" fill="#000"/><path d="M44 56 L58 56 L58 50 L50 47 Z" fill="#000"/>'],
  ['Baum und Fisch','umweltgefährlich','<path d="M28 52 L28 32 M28 38 L22 30 M28 36 L34 28" stroke="#000" stroke-width="3" fill="none"/><path d="M38 55 Q48 47 56 55 Q48 61 38 55 Z M56 55 L60 51 L60 59 Z" fill="#000"/>']];
 el.innerHTML='<h4>Piktogramm-Karten <small>Was bedeutet das Zeichen? Erst überlegen, dann antippen.</small></h4><div class="ghs">'+P.map((p,i)=>'<button class="gc" type="button" data-i="'+i+'"><svg viewBox="0 0 80 80" width="74" height="74">'+D+p[2]+'</svg><span class="gn">'+p[0]+'</span><span class="gm">'+p[1]+'</span></button>').join('')+'</div>';
 $$('.gc',el).forEach(b=>b.onclick=()=>b.classList.toggle('open'))})();

/* ================= Karteikarten ================= */
(function(){const fc=$('#fc');if(!fc)return;const qEl=$('#cardQ'),aEl=$('#cardA'),stat=$('#stat'),bar=$('#cmode'),box=$('#cmiss');
 let missMode=false;
 const full=()=>{let d=Array.isArray(S.cards.queue)?S.cards.queue.filter(i=>i>=0&&i<C.length):null;if(!d||(!d.length&&S.cards.done.length<C.length))d=C.map((c,i)=>i).filter(i=>!S.cards.done.includes(i));return d};
 let deck=full();
 const store=()=>{if(!missMode)S.cards.queue=deck.slice();save();info()};
 function info(){const n=S.cards.miss.length;$('#cmv').textContent='Fehler ansehen ('+n+')';$('#cmv').disabled=!n;$('#cmp').disabled=!n&&!missMode;$('#cmp').textContent=missMode?'Alle Karten üben':'Nur Fehler üben ('+n+')';
  bar.style.display=missMode?'block':'none';if(box.dataset.open)list()}
 function list(){const m=S.cards.miss;box.innerHTML=m.length?'<h4>Deine Fehler-Karten <small>Karten, bei denen du „Nochmal“ gedrückt hast. Mit „Kann ich“ verschwinden sie wieder.</small></h4><ul class="mlist">'+m.map(i=>'<li><div class="grow"><div><b>'+C[i][0]+'</b></div><div class="small" style="color:var(--ink)">'+C[i][1]+'</div></div><button class="btn" type="button" data-r="'+i+'">Entfernen</button></li>').join('')+'</ul>':'<p>Keine Fehler-Karten – stark!</p>';
  $$('[data-r]',box).forEach(b=>b.onclick=()=>{S.cards.miss=S.cards.miss.filter(x=>x!==+b.dataset.r);if(missMode)deck=deck.filter(x=>x!==+b.dataset.r);save();info();if(missMode)show()})}
 function show(){const f=fc.classList.contains('flip');fc.classList.remove('flip');
  if(!deck.length){qEl.innerHTML=missMode?'Alle Fehler-Karten geschafft!':'Fertig! Alle '+C.length+' Karten gekonnt.';aEl.innerHTML=missMode?'Zurück zu allen Karten über den Knopf unten.':'Starte neu, um nochmal zu üben.';stat.textContent='';return}
  const c=C[deck[0]];setTimeout(()=>{qEl.innerHTML=c[0];aEl.innerHTML=c[1]},f?250:0);stat.textContent=missMode?'Fehler-Modus · noch '+deck.length+' Karten':'Noch '+deck.length+' Karten · gekonnt: '+S.cards.done.length+' von '+C.length}
 fc.addEventListener('click',()=>fc.classList.toggle('flip'));
 fc.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();fc.classList.toggle('flip')}});
 $('#yes').onclick=()=>{if(!deck.length)return;const i=deck.shift();if(!S.cards.done.includes(i))S.cards.done.push(i);S.cards.miss=S.cards.miss.filter(x=>x!==i);if(missMode){const q=S.cards.queue;if(Array.isArray(q))S.cards.queue=q.filter(x=>x!==i)}store();show()};
 $('#no').onclick=()=>{if(!deck.length)return;const i=deck[0];if(!S.cards.miss.includes(i))S.cards.miss.push(i);deck.push(deck.shift());store();show()};
 $('#mix').onclick=()=>{for(let i=deck.length-1;i>0;i--){const j=rnd(i+1);[deck[i],deck[j]]=[deck[j],deck[i]]}store();show()};
 $('#reset').onclick=()=>{missMode=false;S.cards.done=[];deck=C.map((c,i)=>i);store();show()};
 $('#cmv').onclick=()=>{if(box.dataset.open){delete box.dataset.open;box.innerHTML='';box.style.display='none'}else{box.dataset.open=1;box.style.display='block';list()}};
 $('#cmp').onclick=()=>{missMode=!missMode;deck=missMode?S.cards.miss.slice():full();info();show();window.scrollTo({top:fc.getBoundingClientRect().top+scrollY-90})};
 info();show()})();

/* ================= Trainer ================= */
const RM={1:'I',2:'II',3:'III',4:'IV',5:'V',6:'VI',7:'VII',8:'VIII'},BI={1:1,2:2,3:3,4:4,5:3,6:2,7:1,8:0};
const SY=E.map(e=>[e[0],e[1]]).concat(XS),EB=E.filter(e=>e[3]<=5);
const romToNum=v=>{const r={'0':0,'i':1,'ii':2,'iii':3,'iv':4,'null':0,'o':0};v=v.trim().toLowerCase();return /^\d+$/.test(v)?+v:(v in r?r[v]:NaN)};
const AT=[["Welches Teilchen hat die Ladung +1?",["proton","protonen"],"Proton"],["Welches Teilchen im Atomkern ist ungeladen?",["neutron","neutronen"],"Neutron"],["Welches Teilchen ist negativ geladen?",["elektron","elektronen"],"Elektron"],["Wo befinden sich die Elektronen?",["huelle","atomhuelle","inderhuelle","inderatomhuelle"],"in der Atomhülle"],["Wer stellte sich Atome als unteilbare Kugeln vor?",["dalton","johndalton"],"John Dalton"],["Wer entdeckte mit dem Streuversuch den Atomkern?",["rutherford","ernestrutherford"],"Ernest Rutherford"],["Auf welche Folie schoss Rutherford die α-Teilchen?",["gold","goldfolie"],"Goldfolie"],["Wie nennt man Atome mit gleicher Protonen-, aber anderer Neutronenzahl?",["isotope","isotop"],"Isotope"],["Massenzahl minus Ordnungszahl ergibt die Zahl der …",["neutronen","neutron"],"Neutronen"],["Welche Ladung hat der Atomkern?",["positiv","plus","+","positivgeladen"],"positiv"],["Die Ordnungszahl gibt die Zahl der … an.",["protonen","proton"],"Protonen"],["Wo steckt fast die ganze Masse eines Atoms?",["kern","atomkern","imkern","imatomkern"],"im Atomkern"]];
const LB=[["Was bedeutet das Piktogramm <b>Flamme</b>?",["entzuendbar","entzuendlich","brennbar","leichtentzuendlich"],"entzündbar"],["Was bedeutet das Piktogramm <b>Flamme über Kreis</b>?",["brandfoerdernd","oxidierend"],"brandfördernd"],["Was bedeutet das Piktogramm <b>Totenkopf</b>?",["giftig","akutgiftig","toxisch","sehrgiftig"],"(akut) giftig"],["Was bedeutet das Piktogramm <b>Ausrufezeichen</b>?",["gesundheitsschaedlich","reizend","gesundheitsschaedlichreizend"],"gesundheitsschädlich / reizend"],["Was bedeutet das Piktogramm <b>Ätzwirkung</b>?",["aetzend"],"ätzend"],["Was bedeutet das Piktogramm <b>explodierende Bombe</b>?",["explosiv","explosionsgefaehrlich"],"explosiv"],["Was bedeutet das Piktogramm <b>toter Baum und Fisch</b>?",["umweltgefaehrlich","umweltschaedlich","gewaessergefaehrdend"],"umweltgefährlich"],["Welche Bunsenbrenner-Flamme ist am heißesten: leuchtend oder rauschend?",["rauschend","rauschende","blau","dierauschende"],"die rauschende (blaue)"],["Wie weit füllt man ein Reagenzglas höchstens?",["1/3","eindrittel","drittel","zueinemdrittel","biszueinemdrittel"],"zu einem Drittel"],["Wie riecht man im Chemieunterricht richtig?",["zufaecheln","faecheln","mitderhandzufaecheln","chemischriechen"],"zufächeln (chemisch riechen)"]];
const SUBS={
 kreuz:{n:'Kreuzschema',L:F,ph:'Formel, z. B. Al2O3',q:t=>'Formel für <b>'+F[t.i][0]+'</b>?',c:(t,v)=>[unsub(v)===F[t.i][1],sub(F[t.i][1])],h:()=>'Bindigkeiten über Kreuz als Index, dann kürzen, wenn möglich.'},
 n2f:{n:'Name → Formel',L:N,ph:'Formel, z. B. N2O5',q:t=>'Formel für <b>'+N[t.i][1]+'</b>?',c:(t,v)=>[unsub(v)===unsub(N[t.i][0]),N[t.i][0]],h:()=>'mono 1 · di 2 · tri 3 · tetra 4 · penta 5 · hexa 6'},
 f2n:{n:'Formel → Name',L:N,ph:'Name, z. B. Kohlenstoffdioxid',q:t=>'Wie heißt <b>'+N[t.i][0]+'</b>?',c:(t,v)=>[norm(v)===norm(N[t.i][1]),N[t.i][1]],h:()=>'Erstes Element ohne „mono“; Endung -oxid, -hydrid, -sulfid, -nitrid, -carbid, -phosphid, sonst Stamm + id.'},
 pse:{n:'Periodensystem',L:E,ph:'Symbol oder Name',q:t=>'Welches Element steht in der <b>'+RM[E[t.i][2]]+'. Hauptgruppe, '+E[t.i][3]+'. Periode</b>?',c:(t,v)=>[norm(v)===norm(E[t.i][0])||norm(v)===norm(E[t.i][1]),E[t.i][1]+' ('+E[t.i][0]+')'],h:t=>'Elementfamilie: '+['','Alkalimetalle','Erdalkalimetalle','Bor-Gruppe','Kohlenstoff-Gruppe','Stickstoff-Gruppe','Chalkogene','Halogene','Edelgase'][E[t.i][2]]},
 sym:{n:'Elementsymbole',L:SY,dirs:2,ph:'Antwort eintippen',q:t=>t.d?'Welches Element hat das Symbol <b>'+SY[t.i][0]+'</b>?':'Elementsymbol von <b>'+SY[t.i][1]+'</b>?',c:(t,v)=>t.d?[norm(v)===norm(SY[t.i][1]),SY[t.i][1]]:[v.trim()===SY[t.i][0],SY[t.i][0]+' (Groß-/Kleinschreibung zählt)'],h:t=>t.d?'Beginnt mit „'+SY[t.i][1][0]+'“':'Erster Buchstabe groß, zweiter klein'},
 bind:{n:'Bindigkeit',L:EB,ph:'Zahl, z. B. 3 oder III',q:t=>'Welche Bindigkeit hat <b>'+EB[t.i][1]+' ('+EB[t.i][0]+')</b>? <span class="small">('+RM[EB[t.i][2]]+'. Hauptgruppe)</span>',c:(t,v)=>{const b=BI[EB[t.i][2]];return[romToNum(v)===b,b+' ('+['0','I','II','III','IV'][b]+')']},h:()=>'Hauptgruppe I–IV: wie die Nummer; ab V wieder runter: 3, 2, 1, 0.'},
 atom:{n:'Atombau',L:A,ph:'p e n, z. B. 3 3 4',q:t=>'Wie viele Protonen, Elektronen und Neutronen hat <b style="font-size:1.2em">'+A[t.i][0]+'</b>?',c:(t,v)=>{const n=(v.match(/\d+/g)||[]).map(Number),a=A[t.i],s=[a[2],a[2],a[1]-a[2]];return[n.length===3&&n.every((x,k)=>x===s[k]),s[0]+' p⁺, '+s[1]+' e⁻, '+s[2]+' n']},h:()=>'p⁺ = e⁻ = Ordnungszahl (unten); n = Massenzahl (oben) − Ordnungszahl'},
 atomq:{n:'Atommodelle',L:AT,ph:'Antwort eintippen',q:t=>AT[t.i][0],c:(t,v)=>[AT[t.i][1].includes(norm(v)),AT[t.i][2]],h:t=>'Beginnt mit „'+AT[t.i][2][0]+'“'},
 nach:{n:'Nachweise',L:W,ph:'Antwort eintippen',q:t=>W[t.i][0],c:(t,v)=>[W[t.i][1].includes(norm(v)),W[t.i][2]],h:t=>W[t.i][3]},
 lab:{n:'Labor & Sicherheit',L:LB,ph:'Antwort eintippen',q:t=>LB[t.i][0],c:(t,v)=>[LB[t.i][1].includes(norm(v)),LB[t.i][2]],h:t=>'Beginnt mit „'+LB[t.i][2].replace(/^\(|^die /,'')[0]+'“'}};
const CATS=[{id:'form',t:'Formeln & Namen',d:'Kreuzschema, Name → Formel, Formel → Name',s:'Fo',c:'',subs:['kreuz','n2f','f2n']},
 {id:'pse',t:'Periodensystem',d:'Hauptgruppe & Periode, Elementsymbole, Bindigkeit',s:'Ps',c:'c2',subs:['pse','sym','bind']},
 {id:'atom',t:'Atombau',d:'Protonen, Neutronen, Elektronen, Dalton & Rutherford',s:'At',c:'c3',subs:['atom','atomq']},
 {id:'nach',t:'Nachweise & Labor',d:'Nachweisreaktionen, Indikatoren, Piktogramme, Regeln',s:'Nw',c:'c4',subs:['nach','lab']}];
const catOf=s=>CATS.find(c=>c.subs.includes(s));
const tKey=t=>t.s+':'+t.i+':'+(t.d||0);
const fromKey=k=>{const [s,i,d]=k.split(':');return{s,i:+i,d:+d}};
const TR=$('#trainer');
let mode=null,cur=null,lastKey='',answered=false,firstTry=true;
function trHome(){mode=null;const m=S.tr.mist.length;
 TR.innerHTML='<h2 class="plain">Trainer</h2><p class="lead">Wähle eine Kategorie. Die Aufgaben kommen gemischt, falsche Antworten landen automatisch in deinen Fehlern.</p><div class="cats">'+CATS.map(c=>{const st=S.tr.stats[c.id]||{ok:0,all:0},n=c.subs.reduce((a,s)=>a+SUBS[s].L.length*(SUBS[s].dirs||1),0),mf=S.tr.mist.filter(x=>catOf(fromKey(x.k).s)===c).length;return '<button class="cat" type="button" data-c="'+c.id+'"><span class="tile '+c.c+'"><i>'+(CATS.indexOf(c)+1)+'</i><em>'+c.s+'</em></span><b>'+c.t+'</b><span>'+c.d+'</span><span class="meta">'+n+' Aufgaben · '+(st.all?st.ok+' von '+st.all+' richtig':'noch nicht geübt')+(mf?' · '+mf+' Fehler':'')+'</span></button>'}).join('')+'</div>'+
 '<div class="mistakes"><span class="grow">'+(m?'Du hast gerade <b>'+m+' Fehler</b> offen.':'Keine offenen Fehler – stark!')+'</span><button class="btn" type="button" id="mview"'+(m?'':' disabled')+'>Fehler ansehen</button><button class="btn red" type="button" id="mrep"'+(m?'':' disabled')+'>Fehler wiederholen</button></div>';
 $$('.cat',TR).forEach(b=>b.onclick=()=>trPlay(b.dataset.c));$('#mview').onclick=trList;$('#mrep').onclick=()=>trPlay('mist')}
function pick(){if(mode==='mist'){const l=S.tr.mist;if(!l.length)return null;let k=l[0].k;if(l.length>1&&k===lastKey)k=l[1].k;return fromKey(k)}
 const c=CATS.find(x=>x.id===mode);let t,tries=0;do{const s=c.subs[rnd(c.subs.length)],D=SUBS[s];t={s,i:rnd(D.L.length),d:D.dirs?rnd(D.dirs):0};tries++}while(tKey(t)===lastKey&&tries<10);return t}
function trPlay(m){mode=m;nextTask()}
function header(){if(mode==='mist')return 'Fehler wiederholen · noch '+S.tr.mist.length+' offen';const c=CATS.find(x=>x.id===mode),st=S.tr.stats[c.id]||{ok:0,all:0};return c.t+' · '+st.ok+' von '+st.all+' richtig'}
function nextTask(){cur=pick();if(!cur){TR.innerHTML='<h2 class="plain">Geschafft!</h2><p>Alle Fehler sind ausgebügelt.</p><div class="row"><button class="btn dark" type="button" id="bk">Zurück zu den Kategorien</button></div>';$('#bk').onclick=trHome;return}
 lastKey=tKey(cur);answered=false;firstTry=true;const D=SUBS[cur.s];
 TR.innerHTML='<div class="topline"><button class="btn" type="button" id="bk">← Kategorien</button><span class="status" id="hd">'+header()+'</span></div><div class="task"><div class="kind">'+D.n+'</div><div class="q">'+D.q(cur)+'</div><input class="inp" id="ans" placeholder="'+D.ph+'" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go"><div class="row"><button class="btn green" type="button" id="chk">Prüfen</button><button class="btn" type="button" id="nx">'+(mode==='mist'?'Überspringen':'Nächste')+'</button><button class="btn" type="button" id="hp">Tipp</button>'+(BETA?'<button class="btn" type="button" id="shs">Lösung anzeigen</button>':'')+'</div><div class="res" id="res" aria-live="polite"></div></div>';
 const inp=$('#ans');$('#bk').onclick=trHome;$('#chk').onclick=check;$('#nx').onclick=()=>{if(mode==='mist'&&!answered){const l=S.tr.mist,ix=l.findIndex(x=>x.k===tKey(cur));if(ix>=0){l.push(l.splice(ix,1)[0]);save()}}nextTask()};
 $('#hp').onclick=()=>{const r=$('#res');r.className='res';r.textContent='Tipp: '+D.h(cur)};
 const shs=$('#shs');if(shs)shs.onclick=()=>{if(answered)return;const sol=D.c(cur,'\u0000')[1],k=tKey(cur),l=S.tr.mist,ix=l.findIndex(x=>x.k===k),r=$('#res');
  if(firstTry&&mode!=='mist'){const c=catOf(cur.s).id,st=S.tr.stats[c]||(S.tr.stats[c]={ok:0,all:0});st.all++}
  const e={k,a:'(Lösung angezeigt)',t:Date.now()};if(ix>=0)l[ix]=e;else l.push(e);
  firstTry=false;answered=true;r.className='res no';r.innerHTML='Lösung: <b>'+sol+'</b> <span class="small">– zählt als Fehler. Enter oder „Weiter“ für die nächste Aufgabe.</span>';$('#nx').textContent='Weiter';save();$('#hd').textContent=header()};
 inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if(answered)nextTask();else check()}});
 setTimeout(()=>{try{inp.focus({preventScroll:true})}catch(e){}},30)}
function check(){const inp=$('#ans'),v=inp.value;if(!v.trim())return;const D=SUBS[cur.s],[ok,sol]=D.c(cur,v),r=$('#res'),k=tKey(cur),l=S.tr.mist;
 if(firstTry&&mode!=='mist'){const c=catOf(cur.s).id,st=S.tr.stats[c]||(S.tr.stats[c]={ok:0,all:0});st.all++;if(ok){st.ok++;earn(1)}}
 if(ok&&mode==='mist'&&firstTry)earn(2);
 const ix=l.findIndex(x=>x.k===k);
 if(ok){if(ix>=0)l.splice(ix,1);answered=true;r.className='res ok';r.innerHTML='✔ Richtig! Enter oder „Weiter“ für die nächste Aufgabe.';$('#nx').textContent='Weiter'}
 else{const e={k,a:v.trim().slice(0,80),t:Date.now()};if(ix>=0)l[ix]=e;else l.push(e);r.className='res no';r.innerHTML='✘ Nicht ganz. Richtig wäre: <b>'+sol+'</b>'}
 firstTry=false;save();$('#hd').textContent=header()}
function trList(){const l=S.tr.mist;
 TR.innerHTML='<div class="topline"><button class="btn" type="button" id="bk">← Kategorien</button><span class="status">'+l.length+' Fehler</span></div><h2 class="plain">Deine Fehler</h2>'+(l.length?'<ul class="mlist">'+l.map((x,j)=>{const t=fromKey(x.k),D=SUBS[t.s];if(!D)return'';const sol=D.c(t,'\u0000')[1];return '<li><div class="grow"><div class="small">'+D.n+'</div><div>'+D.q(t)+'</div><div class="you">Deine Antwort: '+escH(x.a)+'</div><div class="sol">Richtig: '+sol+'</div></div><button class="btn" type="button" data-j="'+j+'">Entfernen</button></li>'}).join('')+'</ul>':'<p>Keine offenen Fehler.</p>')+
 '<div class="row"><button class="btn red" type="button" id="mrep"'+(l.length?'':' disabled')+'>Fehler wiederholen</button><button class="btn" type="button" id="mclr"'+(l.length?'':' disabled')+'>Alle Fehler löschen</button></div>';
 $('#bk').onclick=trHome;$('#mrep').onclick=()=>trPlay('mist');
 $$('[data-j]',TR).forEach(b=>b.onclick=()=>{l.splice(+b.dataset.j,1);save();trList()});
 const c=$('#mclr');c.onclick=()=>{if(c.dataset.sure){S.tr.mist=[];save();trList()}else{c.dataset.sure=1;c.textContent='Wirklich alle löschen?';c.classList.add('red')}}}
if(TR){trHome();window.trRefresh=()=>{if(mode)nextTask();else trHome()}}

/* ================= Spiel: Molekül-Fänger ================= */
const GAME={UNLOCK:40,SEC:12,MAXB:600,START:180};
function gameInit(){if(S.game&&typeof S.game==='object')return;
 const q=Object.keys(S.quiz||{}).reduce((a,k)=>a+(Q[k]?Object.keys(S.quiz[k]).filter(i=>S.quiz[k][i]===Q[k][i][2]).length:0),0);
 const t=Object.values((S.tr&&S.tr.stats)||{}).reduce((a,s)=>a+(s.ok||0),0);
 const lp=q+t;S.game={lp,bank:0,unlocked:false,best:0,games:0};
 if(lp>=GAME.UNLOCK){S.game.unlocked=true;S.game.bank=GAME.START}}
gameInit();
function toast(msg){const t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.classList.add('on'),30);setTimeout(()=>{t.classList.remove('on');setTimeout(()=>t.remove(),400)},2600)}
function earn(n){const g=S.game;g.lp+=n;if(!g.unlocked&&g.lp>=GAME.UNLOCK){g.unlocked=true;g.bank=Math.min(GAME.MAXB,g.bank+GAME.START);toast('Spiel freigeschaltet! 3 Minuten Spielzeit warten auf dich.')}else if(g.unlocked){const before=g.bank;g.bank=Math.min(GAME.MAXB,g.bank+n*GAME.SEC);if(g.bank>before&&Math.floor(g.bank/60)>Math.floor(before/60))toast('Spielzeit: '+Math.floor(g.bank/60)+' Minuten angespart')}
 if(window.gameRefresh)window.gameRefresh()}

(function(){const sec=$('#game');if(!sec)return;
 const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
 const ATOM={H:['#ffffff','#22303a'],O:['#e2553f','#fff'],C:['#22303a','#fff'],N:['#3d6fb6','#fff'],S:['#f4b740','#22303a'],Cl:['#2f9e73','#fff'],He:['#c9b8ef','#22303a'],Ne:['#c9b8ef','#22303a'],Ar:['#c9b8ef','#22303a']};
 const MOL=[
  ['H2O','Wasser',{H:2,O:1},1,'Nachweis mit Watesmo-Papier: wird blau.'],['O2','Sauerstoff',{O:2},1,'Nachweis: Glimmspan flammt auf.'],['H2','Wasserstoff',{H:2},1,'Knallgasprobe: Plopp!'],['HCl','Wasserstoffmonochlorid',{H:1,Cl:1},1,'Cl ist ein Halogen (VII. Hauptgruppe).'],
  ['CO2','Kohlenstoffdioxid',{C:1,O:2},2,'Kalkwasser wird trüb.'],['N2','Stickstoff',{N:2},2,'Zweiatomig – Merkwort HONClBrIF.'],['Cl2','Chlor',{Cl:2},2,'Bei Raumtemperatur ein Gas.'],['H2S','Diwasserstoffmonosulfid',{H:2,S:1},2,'S ist II-bindig wie O.'],
  ['NH3','Stickstofftrihydrid (Ammoniak)',{N:1,H:3},3,'N ist III-bindig.'],['CH4','Kohlenstofftetrahydrid (Methan)',{C:1,H:4},3,'C ist IV-bindig.'],['SO2','Schwefeldioxid',{S:1,O:2},3,'Name: „mono“ am Anfang fällt weg.'],
  ['H2O2','Diwasserstoffdioxid',{H:2,O:2},4,'Di + di: 2 H und 2 O.'],['CCl4','Kohlenstofftetrachlorid',{C:1,Cl:4},4,'Kreuzschema: C IV, Cl I.'],['CS2','Kohlenstoffdisulfid',{C:1,S:2},4,'C₂S₄ gekürzt → CS₂.']];
 const subF=f=>f.replace(/(\d)/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
 let cv,ctx,W,H,dpr,run=null,raf=0;
 window.gameRefresh=()=>{if(!run)lobby()};
 function lobby(){const g=S.game;
  if(!g.unlocked){const p=Math.min(100,100*g.lp/GAME.UNLOCK);
   sec.innerHTML='<h2 class="plain">Spiel: Molekül-Fänger</h2><div class="panel"><h4>Noch gesperrt <small>Erst lernen, dann spielen.</small></h4><p>Sammle <b>'+GAME.UNLOCK+' Lernpunkte</b>, um das Spiel freizuschalten. Du hast <b>'+g.lp+'</b>.</p><div class="prog" style="height:16px"><i style="width:'+p+'%"></i></div><ul><li>Richtige Antwort im Trainer (erster Versuch): <b>+1</b></li><li>Richtige Antwort im Mini-Quiz: <b>+1</b></li><li>Fehler erfolgreich wiederholt: <b>+2</b></li></ul><div class="row"><button class="btn green" type="button" data-go="trainer">Zum Trainer</button><button class="btn" type="button" data-go="sum">Zu den Mini-Quizzen</button></div></div>';
  }else{
   sec.innerHTML='<h2 class="plain">Spiel: Molekül-Fänger</h2><div class="panel"><h4>Bau Moleküle aus fallenden Atomen</h4><div class="gstats"><div><span>Spielzeit</span><b>'+fmt(g.bank)+'</b></div><div><span>Highscore</span><b>'+g.best+'</b></div><div><span>Lernpunkte</span><b>'+g.lp+'</b></div></div><ul><li>Fang mit dem Kolben genau die Atome, die das gesuchte Molekül braucht.</li><li>Falsches oder überzähliges Atom: <b>ein Herz weg</b>. Du hast 3 Herzen.</li><li>Edelgase (lila) reagieren nicht – fangen gibt +5.</li><li>★ Katalysator: alles wird kurz langsamer.</li><li>Steuern: Finger/Maus bewegen oder Pfeiltasten.</li></ul><p class="small">Neue Spielzeit: +'+GAME.SEC+' s pro Lernpunkt, höchstens '+GAME.MAXB/60+' Minuten angespart. Die Zeit läuft nur während des Spielens.</p><div class="row"><button class="btn green" type="button" id="gstart"'+(g.bank<5?' disabled':'')+'>'+(g.bank<5?'Keine Spielzeit – erst lernen':'Spielen')+'</button>'+(g.bank<5?'<button class="btn" type="button" data-go="trainer">Zum Trainer</button>':'')+'</div></div>'}
  $$('[data-go]',sec).forEach(b=>b.onclick=()=>showTab(b.dataset.go));const st=$('#gstart',sec);if(st)st.onclick=start}
 function size(){const w=Math.min(sec.clientWidth||360,520);W=w;H=Math.round(Math.min(window.innerHeight*0.68,w*1.35));dpr=window.devicePixelRatio||1;cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';ctx.setTransform(dpr,0,0,dpr,0,0)}
 function pickMol(){const lv=run.level,pool=MOL.filter(m=>m[3]<=lv);let m;do{m=pool[rnd(pool.length)]}while(pool.length>1&&run.mol&&m[0]===run.mol[0]);run.mol=m;run.have={}}
 function start(){if(S.game.bank<5)return;
  sec.innerHTML='<div class="topline"><button class="btn" type="button" id="gquit">Beenden</button><span class="status" id="gtime"></span></div><div class="gcanvas"><canvas id="gcv" aria-label="Spielfeld"></canvas><div class="gover" id="gover" style="display:none"></div></div><p class="small" style="text-align:center">Kolben mit Finger/Maus bewegen oder Pfeiltasten benutzen.</p>';
  cv=$('#gcv');ctx=cv.getContext('2d');size();
  run={x:W/2,atoms:[],score:0,lives:3,level:1,made:0,combo:1,t0:performance.now(),last:performance.now(),spawn:0,slow:0,msg:null,keys:{},paused:false,acc:0};pickMol();
  const move=e=>{const r=cv.getBoundingClientRect();run.x=Math.max(30,Math.min(W-30,e.clientX-r.left))};
  cv.addEventListener('pointermove',move);cv.addEventListener('pointerdown',e=>{move(e);cv.setPointerCapture&&cv.setPointerCapture(e.pointerId)});cv.style.touchAction='none';
  run.kd=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){run.keys[e.key]=true;e.preventDefault()}};run.ku=e=>{run.keys[e.key]=false};
  window.addEventListener('keydown',run.kd);window.addEventListener('keyup',run.ku);
  $('#gquit').onclick=()=>end('Beendet');S.game.games=(S.game.games||0)+1;save();raf=requestAnimationFrame(loop)}
 function spawn(){const need=run.mol[2],r=Math.random();let sym;
  if(r<0.05)sym='★';else if(r<0.17)sym=['He','Ne','Ar'][rnd(3)];
  else if(r<0.72){const opts=Object.keys(need).filter(k=>(run.have[k]||0)<need[k]);sym=opts.length?opts[rnd(opts.length)]:Object.keys(need)[0]}
  else{const all=['H','O','C','N','S','Cl'];sym=all[rnd(all.length)]}
  const sp=(70+run.level*14+Math.random()*40);run.atoms.push({x:24+Math.random()*(W-48),y:-20,v:sp,s:sym,r:sym.length>1?19:17})}
 function loop(now){if(!run)return;const dt=Math.min(.05,(now-run.last)/1000);run.last=now;
  if(document.hidden||!$('#game.on')){run.last=now;raf=requestAnimationFrame(loop);return}
  run.acc+=dt;if(run.acc>=1){const s=Math.floor(run.acc);run.acc-=s;S.game.bank=Math.max(0,S.game.bank-s);if(S.game.bank<=0){draw();return end('Zeit um')}}
  if(run.keys.ArrowLeft)run.x=Math.max(30,run.x-380*dt);if(run.keys.ArrowRight)run.x=Math.min(W-30,run.x+380*dt);
  const slowF=run.slow>0?0.45:1;if(run.slow>0)run.slow-=dt;
  run.spawn-=dt;if(run.spawn<=0){spawn();run.spawn=Math.max(.42,1.15-run.level*0.12)*(run.slow>0?1.6:1)}
  const fy=H-54;
  for(const a of run.atoms){a.y+=a.v*dt*slowF;
   if(!a.done&&a.y+a.r>=fy&&a.y-a.r<fy+20&&Math.abs(a.x-run.x)<40){a.done=true;catchA(a)}
   if(a.y>H+30)a.done=true}
  run.atoms=run.atoms.filter(a=>!a.done);if(run.msg&&now>run.msg.until)run.msg=null;
  draw();if(run)raf=requestAnimationFrame(loop)}
 function say(t,c,ms){run.msg={t,c,until:performance.now()+(ms||1300)}}
 function catchA(a){const need=run.mol[2];
  if(a.s==='★'){run.slow=5;say('Katalysator! Alles langsamer','#d9a21b');return}
  if(['He','Ne','Ar'].includes(a.s)){run.score+=5;say(a.s+' ist ein Edelgas – reagiert nicht (+5)','#7a5fc0');return}
  if((run.have[a.s]||0)<(need[a.s]||0)){run.have[a.s]=(run.have[a.s]||0)+1;run.score+=10;
   if(Object.keys(need).every(k=>(run.have[k]||0)===need[k])){run.made++;const pts=100*run.combo;run.score+=pts;say(subF(run.mol[0])+' = '+run.mol[1]+' ✔  +'+pts+'  ·  '+run.mol[4],'#2f9e73',2400);run.combo=Math.min(5,run.combo+1);run.level=1+Math.floor(run.made/3);pickMol()}}
  else{run.lives--;run.combo=1;say(need[a.s]?'Zu viel '+a.s+'! '+subF(run.mol[0])+' braucht nur '+need[a.s]+'.':a.s+' gehört nicht in '+subF(run.mol[0])+'!','#e2553f',1700);if(navigator.vibrate)navigator.vibrate(60);if(run.lives<=0){draw();end('Keine Herzen mehr')}}}
 function draw(){const c=ctx;c.clearRect(0,0,W,H);c.fillStyle='#fffdf8';c.fillRect(0,0,W,H);
  c.fillStyle='#e7dfcf';for(let x=11;x<W;x+=22)for(let y=11;y<H;y+=22){c.beginPath();c.arc(x,y,1,0,7);c.fill()}
  if(run.slow>0){c.fillStyle='rgba(244,183,64,.10)';c.fillRect(0,0,W,H)}
  // Ziel
  const need=run.mol[2];c.fillStyle='#22303a';c.font='700 13px Nunito, sans-serif';c.textAlign='left';c.fillText('Baue:',12,24);
  c.font='700 26px Fraunces, Georgia, serif';c.fillText(subF(run.mol[0]),56,28);let bx=12,by=40;
  Object.keys(need).forEach(k=>{for(let i=0;i<need[k];i++){const got=i<(run.have[k]||0);c.beginPath();c.arc(bx+11,by+11,10,0,7);c.fillStyle=got?ATOM[k][0]:'#fff';c.fill();c.lineWidth=1.5;c.strokeStyle='#22303a';if(!got)c.setLineDash([3,3]);c.stroke();c.setLineDash([]);c.fillStyle=got?ATOM[k][1]:'#9aa7b0';c.font='800 9px Nunito, sans-serif';c.textAlign='center';c.fillText(k,bx+11,by+14);bx+=24}});
  c.textAlign='right';c.fillStyle='#22303a';c.font='800 15px Nunito, sans-serif';c.fillText(run.score+' Pkt',W-12,24);
  c.font='16px sans-serif';c.fillStyle='#e2553f';c.fillText('♥'.repeat(Math.max(0,run.lives))+'♡'.repeat(Math.max(0,3-run.lives)),W-12,46);
  c.font='700 12px Nunito, sans-serif';c.fillStyle='#5d6b74';c.fillText('Stufe '+run.level+(run.combo>1?' · Combo ×'+run.combo:''),W-12,64);
  $('#gtime')&&($('#gtime').textContent='Spielzeit übrig: '+fmt(S.game.bank));
  // Atome
  for(const a of run.atoms){c.beginPath();c.arc(a.x,a.y,a.r,0,7);if(a.s==='★'){c.fillStyle='#f4b740'}else c.fillStyle=ATOM[a.s][0];c.fill();c.lineWidth=1.8;c.strokeStyle='#22303a';c.stroke();
   c.fillStyle=a.s==='★'?'#22303a':ATOM[a.s][1];c.font='800 '+(a.s.length>1?13:15)+'px Nunito, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(a.s,a.x,a.y+1);c.textBaseline='alphabetic'}
  // Kolben
  const x=run.x,fy=H-54;c.save();c.translate(x,fy);c.lineJoin='round';c.lineWidth=3;c.strokeStyle='#22303a';
  c.beginPath();c.moveTo(-12,-6);c.lineTo(-12,10);c.lineTo(-34,44);c.quadraticCurveTo(-36,50,-28,50);c.lineTo(28,50);c.quadraticCurveTo(36,50,34,44);c.lineTo(12,10);c.lineTo(12,-6);
  c.fillStyle='#fff';c.fill();c.save();c.clip();c.fillStyle=run.slow>0?'#f4b740':'#2f9e73';c.fillRect(-40,30,80,30);c.restore();c.stroke();
  c.fillStyle='#e2553f';c.fillRect(-16,-10,32,7);c.strokeRect(-16,-10,32,7);c.restore();
  // Nachricht
  if(run.msg){c.font='800 14px Nunito, sans-serif';c.textAlign='center';const words=run.msg.t.split('  ·  ');let yy=H/2-20;words.forEach((w,i)=>{const lines=wrapC(w,W-40);lines.forEach(l=>{const tw=c.measureText(l).width;c.fillStyle='rgba(255,253,248,.92)';c.fillRect(W/2-tw/2-8,yy-16,tw+16,22);c.fillStyle=i?'#22303a':run.msg.c;c.fillText(l,W/2,yy);yy+=24})})}}
 function wrapC(t,max){const out=[];let cur='';t.split(' ').forEach(w=>{const tr=(cur+' '+w).trim();if(ctx.measureText(tr).width>max&&cur){out.push(cur);cur=w}else cur=tr});if(cur)out.push(cur);return out}
 function end(why){if(!run)return;cancelAnimationFrame(raf);window.removeEventListener('keydown',run.kd);window.removeEventListener('keyup',run.ku);
  const sc=run.score,made=run.made,rec=sc>(S.game.best||0);if(rec)S.game.best=sc;const r=run;run=null;save();
  const ov=$('#gover');if(ov){ov.style.display='flex';ov.innerHTML='<div class="panel" style="text-align:center;max-width:320px"><h4>'+why+'</h4><div class="big">'+sc+' Punkte</div><p>'+made+' Moleküle gebaut'+(rec?' · <b style="color:var(--green)">Neuer Highscore!</b>':'')+'</p><p class="small">Spielzeit übrig: '+fmt(S.game.bank)+'</p><div class="row center"><button class="btn green" type="button" id="gagain"'+(S.game.bank<5?' disabled':'')+'>Nochmal</button><button class="btn" type="button" id="glob">Zurück</button></div></div>';
   $('#gagain').onclick=start;$('#glob').onclick=lobby}else lobby()}
 lobby();
 $$('nav button').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.t!=='game'&&run)end('Pausiert – Spiel beendet')}));
})();

/* ================= Sync über Geräte (Firebase Realtime Database) ================= */
const FB=(typeof FIREBASE_URL==='string'?FIREBASE_URL:'').replace(/\/+$/,'');
const ALPH='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const Sync={code:null,timer:null,busy:false,last:0,
 load(){try{const r=JSON.parse(localStorage.getItem(SKEY));if(r&&r.code&&/^[A-Z2-9]{6}$/.test(r.code)){this.code=r.code;this.last=r.last||0}}catch(e){}},
 persist(){try{if(this.code)localStorage.setItem(SKEY,JSON.stringify({code:this.code,last:this.last}));else localStorage.removeItem(SKEY)}catch(e){}},
 gen(){const a=new Uint32Array(6);(window.crypto||{getRandomValues:x=>x.map(()=>Math.random()*4e9)}).getRandomValues(a);return [...a].map(x=>ALPH[x%ALPH.length]).join('')},
 pretty:c=>c.slice(0,3)+'-'+c.slice(3),
 url:c=>FB+'/saves/'+c+'.json',
 later(){if(!this.code||!FB)return;clearTimeout(this.timer);this.timer=setTimeout(()=>this.push(),2000)},
 async req(method,code,body){const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),12000);try{const r=await fetch(this.url(code),{method,headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined,signal:ctl.signal,cache:'no-store'});if(!r.ok)throw new Error('HTTP '+r.status);return await r.json()}finally{clearTimeout(to)}},
 pack:()=>({app:'chem8b',ts:S.ts||Date.now(),data:JSON.stringify(S)}),
 unpack(j){if(!j||j.app!=='chem8b'||typeof j.data!=='string')return null;try{return JSON.parse(j.data)}catch(e){return null}},
 async create(){for(let i=0;i<6;i++){const c=this.gen();const ex=await this.req('GET',c);if(ex===null){if(!S.ts)S.ts=Date.now(),writeLocal();await this.req('PUT',c,this.pack());this.code=c;this.last=Date.now();this.persist();return c}}throw new Error('Kein freier Code gefunden')},
 async push(){if(!this.code||!FB||this.busy)return;this.busy=true;try{await this.req('PUT',this.code,this.pack());this.last=Date.now();this.persist();ui.status('Synchronisiert um '+new Date(this.last).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'}))}catch(e){ui.status('Offline – wird später synchronisiert',true)}finally{this.busy=false}},
 listen(){if(!FB||!this.code||!window.EventSource)return;try{if(this.es)this.es.close();const es=new EventSource(this.url(this.code));this.es=es;
  es.addEventListener('put',e=>{try{const m=JSON.parse(e.data);if(m&&m.path==='/'&&m.data){const rs=this.unpack(m.data);if(rs&&(rs.ts||0)>(S.ts||0))applyRemote(rs);else ui.status('Live verbunden')}else this.pull(true)}catch(x){}});
  es.addEventListener('patch',()=>this.pull(true));es.addEventListener('cancel',()=>{es.close();this.es=null});}catch(e){}},
 async pull(reload){if(!this.code||!FB)return false;try{const j=await this.req('GET',this.code);if(j===null){ui.status('Dieser Code existiert nicht mehr – bitte neu verbinden.',true);return false}
  const rs=this.unpack(j);if(rs&&(rs.ts||0)>(S.ts||0)){applyRemote(rs);return true}
  if(rs&&(rs.ts||0)<(S.ts||0))await this.push();else{this.last=Date.now();this.persist();ui.status('Alles synchron')}return true}catch(e){ui.status('Offline – Sync gerade nicht möglich',true);return false}}};
let pending=null,lastAct=0;['pointerdown','keydown','input'].forEach(ev=>document.addEventListener(ev,()=>{lastAct=Date.now()},true));
function busy(){const a=document.activeElement;if(a&&a.matches&&a.matches('input,textarea,select'))return true;const ans=$('#ans');if(ans&&ans.value.trim())return true;const fc=$('#fc');if(fc&&fc.classList.contains('flip')&&$('#cards.on'))return true;return Date.now()-lastAct<4000}
function applyRemote(rs){pending=rs;tryApply()}
function tryApply(){if(!pending)return;if(document.hidden){document.addEventListener('visibilitychange',tryApply,{once:true});return}if(busy()){clearTimeout(tryApply.t);tryApply.t=setTimeout(tryApply,2500);return}
 if(JSON.stringify(Object.assign(blank(),pending,{ts:0}))===sig()){S.ts=pending.ts;pending=null;writeLocal();lastSig=sig();return}S=Object.assign(blank(),pending);pending=null;writeLocal();Sync.last=Date.now();Sync.persist();try{sessionStorage.setItem('chem8b-y',String(window.scrollY));sessionStorage.setItem('chem8b-toast','1')}catch(e){}location.reload()}
(function(){try{const y=sessionStorage.getItem('chem8b-y');if(y!==null){sessionStorage.removeItem('chem8b-y');setTimeout(()=>window.scrollTo(0,+y),60)}
 if(sessionStorage.getItem('chem8b-toast')){sessionStorage.removeItem('chem8b-toast');const t=document.createElement('div');t.className='toast';t.textContent='Neuer Stand von deinem anderen Gerät übernommen';document.body.appendChild(t);setTimeout(()=>t.classList.add('on'),30);setTimeout(()=>{t.classList.remove('on');setTimeout(()=>t.remove(),400)},3200)}}catch(e){}})();
Sync.load();

const ui={status(t,bad){const el=$('#syst');if(el){el.textContent=t;el.style.color=bad?'var(--red)':'var(--green)'}},
 render(){const el=$('#sync');if(!el)return;
  el.innerHTML='<h2 class="plain">Speicherstand</h2><p>Dein Fortschritt wird <b>automatisch auf diesem Gerät</b> gespeichert: Karteikarten mit Fehlern, Trainer-Ergebnisse und Fehler, Mini-Quizze, Lückentext'+($('#test')?' und deine Probetest-Punkte':'')+'.</p>'+
  '<div class="panel lab"><h4>Über mehrere Geräte synchronisieren</h4>'+(!FB?'<p><b>Der Sync wird gerade eingerichtet.</b> Bis dahin funktioniert die Notlösung weiter unten.</p>':Sync.code?
   '<p>Dieses Gerät ist verbunden und synchronisiert <b>automatisch in Echtzeit</b> – du musst nichts drücken. Code für dein anderes Gerät:</p><div class="code">'+Sync.pretty(Sync.code)+'</div><div class="row"><button class="btn" type="button" id="cp">Code kopieren</button><button class="btn green" type="button" id="sn">Jetzt synchronisieren</button><button class="btn" type="button" id="dc">Gerät trennen</button></div><p class="status" id="syst">'+(Sync.last?'Zuletzt synchronisiert: '+new Date(Sync.last).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'')+'</p>':
   '<p>Erstelle einen Code auf diesem Gerät – oder gib den Code ein, den du auf einem anderen Gerät bekommen hast.</p><div class="row"><button class="btn green" type="button" id="mk">Sync-Code erstellen</button></div><div class="row"><input class="inp" id="ci" placeholder="Code, z. B. K7P-M2X" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="9" style="flex:1 1 160px;font-size:20px;letter-spacing:2px"><button class="btn dark" type="button" id="cn">Verbinden</button></div><p class="small">Achtung: Beim Verbinden übernimmt dieses Gerät den Stand vom Code. Was hier vorher gespeichert war, wird ersetzt.</p><p class="status" id="syst"></p>')+
   '<p class="small">Gespeichert wird nur dein Lernfortschritt, keine Namen. Wer deinen Code kennt, kann den Stand sehen und ändern – gib ihn also nur auf deinen eigenen Geräten ein.</p></div>'+
  '<div class="panel"><h4>Notlösung ohne Sync <small>Speicherstand als Text kopieren und auf dem anderen Gerät einfügen.</small></h4><div class="row"><button class="btn" type="button" id="ex">Speicherstand als Text kopieren</button></div><textarea class="inp" id="tx" placeholder="Hier einen kopierten Speicherstand einfügen"></textarea><div class="row"><button class="btn" type="button" id="im">Eingefügten Stand laden</button></div><p class="status" id="txs"></p></div>'+
  '<div class="panel"><h4>Neu anfangen</h4><div class="row"><button class="btn" type="button" id="wipe">Fortschritt auf diesem Gerät löschen</button></div></div>';
  const st=(t,bad)=>ui.status(t,bad),copy=async(t,okMsg,fb)=>{try{await navigator.clipboard.writeText(t);(fb||st)(okMsg)}catch(e){const ta=$('#tx');ta.value=t;ta.select();(fb||st)('Markiert – jetzt manuell kopieren')}};
  if(FB&&Sync.code){$('#cp').onclick=()=>copy(Sync.pretty(Sync.code),'Code kopiert');$('#sn').onclick=async()=>{st('Synchronisiere …');await Sync.pull(true)};
   const dc=$('#dc');dc.onclick=()=>{if(dc.dataset.sure){if(Sync.es){Sync.es.close();Sync.es=null}Sync.code=null;Sync.last=0;Sync.persist();ui.render()}else{dc.dataset.sure=1;dc.textContent='Wirklich trennen? (Fortschritt bleibt hier)';dc.classList.add('red')}}}
  else if(FB){$('#mk').onclick=async()=>{st('Erstelle Code …');try{await Sync.create();Sync.listen();ui.render();ui.status('Fertig! Gib den Code auf dem anderen Gerät ein.')}catch(e){st('Hat nicht geklappt ('+e.message+'). Prüf die Internetverbindung.',true)}};
   const ci=$('#ci');ci.oninput=()=>{const c=ci.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);ci.value=c.length>3?c.slice(0,3)+'-'+c.slice(3):c};
   $('#cn').onclick=async()=>{const c=ci.value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length!==6){st('Der Code hat 6 Zeichen.',true);return}
    st('Verbinde …');try{const j=await Sync.req('GET',c);if(j===null){st('Diesen Code gibt es nicht. Vertippt?',true);return}const rs=Sync.unpack(j);if(!rs){st('Das ist kein Code dieser Lernseite.',true);return}
     S=Object.assign(blank(),rs);writeLocal();Sync.code=c;Sync.last=Date.now();Sync.persist();location.reload()}catch(e){st('Keine Verbindung zum Server – nochmal versuchen.',true)}}}
  const txs=t=>{$('#txs').textContent=t};
  $('#ex').onclick=()=>{const t='CHEM8B:'+btoa(unescape(encodeURIComponent(JSON.stringify(S))));copy(t,'Speicherstand kopiert – auf dem anderen Gerät hier einfügen.',txs)};
  $('#im').onclick=()=>{try{const t=$('#tx').value.trim().replace(/^CHEM8B:/,'');const o=JSON.parse(decodeURIComponent(escape(atob(t))));if(!o||typeof o!=='object'||!('tr' in o))throw 0;S=Object.assign(blank(),o);S.ts=Date.now();writeLocal();Sync.later();location.reload()}catch(e){txs('Das sieht nicht nach einem gültigen Speicherstand aus.')}};
  const w=$('#wipe');w.onclick=()=>{if(w.dataset.sure){S=blank();save();location.reload()}else{w.dataset.sure=1;w.textContent='Wirklich alles löschen?';w.classList.add('red')}}}};
ui.render();
if(FB){if(Sync.code){Sync.pull(true);Sync.listen()}document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&Sync.code){Sync.pull(true);if(!Sync.es||Sync.es.readyState===2)Sync.listen()}});setInterval(()=>{if(Sync.code&&document.visibilityState==='visible'&&(!Sync.es||Sync.es.readyState!==1))Sync.pull(true)},20000)}

/* ================= Einklappen (Kapitel, Quizze, Baukästen) ================= */
(function(){if(!S.fold)S.fold={};
 $$('details[data-k]').forEach(d=>{const k=d.dataset.k;if(k in S.fold)d.open=!!S.fold[k];d.addEventListener('toggle',()=>{if(S.fold[k]===d.open||(!(k in S.fold)&&d.open===d.hasAttribute('data-def-open')))return;S.fold[k]=d.open;save()})});
 const all=on=>{$$('#sum details.chap').forEach(d=>{d.open=on})};
 const a=$('#fopen'),b=$('#fclose');if(a)a.onclick=()=>all(true);if(b)b.onclick=()=>all(false)})();

/* ================= Mindmap (links/rechts, aufklappbar) ================= */
(function(){const dataEl=$('#mmdata'),svg=$('#mmsvg'),wrap=$('#mmwrap');if(!dataEl||!svg)return;
 const NS='http://www.w3.org/2000/svg',root=JSON.parse(dataEl.textContent);
 const COLS=[['#ffe3d6','#e2553f'],['#dcebff','#3d6fb6'],['#dff3e8','#2f9e73'],['#fff0c9','#d9a21b']];
 let id=0;(function tag(n,d,col,side,path){n.id=id++;n.d=d;n.col=col;n.side=side;n.path=path;(n.c||[]).forEach((ch,i)=>tag(ch,d+1,d===0?COLS[i%4]:col,d===0?(i<Math.ceil(root.c.length/2)?1:-1):side,path+'.'+i))})(root,0,['#22303a','#22303a'],0,'m');
 if(!S.fold)S.fold={};const isOpen=n=>n.d===0||!!S.fold['mm'+n.path];
 const cv=document.createElement('canvas').getContext('2d');
 const FONT=['700 17px Fraunces, Georgia, serif','700 15px Nunito, sans-serif','700 14px Nunito, sans-serif','600 13.5px Nunito, sans-serif'],LH=[22,20,19,18],MAXC=[40,30,30,34],PADX=12,PADY=8,GX=44,GY=10;
 function wrapText(t,max){const w=t.split(' '),L=[];let cur='';w.forEach(x=>{if((cur+' '+x).trim().length>max&&cur){L.push(cur);cur=x}else cur=(cur+' '+x).trim()});if(cur)L.push(cur);return L}
 function measure(n){const d=Math.min(n.d,3);cv.font=FONT[d];n.lines=wrapText(n.t,MAXC[d]);n.w=Math.ceil(Math.max(...n.lines.map(l=>cv.measureText(l).width)))+PADX*2+(n.c&&n.d>0?22:0);n.h=n.lines.length*LH[d]+PADY*2}
 let scale=(wrap.clientWidth||innerWidth)<500?0.75:1;
 function render(keep){
  const vis=[];(function walk(n){measure(n);vis.push(n);if(isOpen(n)&&n.c)n.c.forEach(walk)})(root);
  const colW={};vis.forEach(n=>{if(n.d){const k=n.side+':'+n.d;colW[k]=Math.max(colW[k]||0,n.w)}});
  const sub=n=>{if(isOpen(n)&&n.c&&n.d>0){const s=n.c.reduce((a,c)=>a+sub(c),0)+GY*(n.c.length-1);n.sh=Math.max(n.h,s)}else n.sh=n.h;return n.sh};
  const sides={1:root.c.filter(n=>n.side===1),'-1':root.c.filter(n=>n.side===-1)};
  const colX=(side,d)=>{let x=root.w/2+GX;for(let k=1;k<d;k++)x+=(colW[side+':'+k]||0)+GX;return side===1?x:-x-(colW[side+':'+d]||0)};
  let H=0;[1,-1].forEach(sd=>{const L=sides[sd];const t=L.reduce((a,n)=>a+sub(n),0)+GY*2*(L.length-1);H=Math.max(H,t)});
  function place(n,top){n.y=top+n.sh/2;n.x=colX(n.side,n.d);if(isOpen(n)&&n.c&&n.d>0){let t=n.y-(n.c.reduce((a,c)=>a+c.sh,0)+GY*(n.c.length-1))/2;n.c.forEach(c=>{place(c,t);t+=c.sh+GY})}}
  [1,-1].forEach(sd=>{const L=sides[sd];const tot=L.reduce((a,n)=>a+n.sh,0)+GY*2*(L.length-1);let t=-tot/2;L.forEach(n=>{place(n,t);t+=n.sh+GY*2})});
  root.x=-root.w/2;root.y=0;
  let minX=0,maxX=0;vis.forEach(n=>{minX=Math.min(minX,n.x);maxX=Math.max(maxX,n.x+n.w)});
  const M=24,W=maxX-minX+M*2,Ht=Math.max(H,root.h)+M*2,ox=-minX+M,oy=Ht/2;
  let before=null;if(keep){const el=svg.querySelector('[data-id="'+keep.id+'"]');if(el){const r=el.getBoundingClientRect();before={x:r.left,y:r.top}}}
  svg.setAttribute('viewBox','0 0 '+W+' '+Ht);svg.setAttribute('width',W*scale);svg.setAttribute('height',Ht*scale);svg.style.marginTop=Math.max(0,(wrap.clientHeight-Ht*scale)/2)+'px';svg.style.marginLeft=Math.max(0,(wrap.clientWidth-W*scale)/2)+'px';
  let s='';
  vis.forEach(n=>{if(!n.d||!isOpen(n)||!n.c)return;});
  (function links(n){if(!(isOpen(n)&&n.c))return;n.c.forEach(c=>{const x1=n.d===0?(c.side===1?n.x+n.w:n.x):(n.side===1?n.x+n.w:n.x),y1=n.y,x2=c.side===1?c.x:c.x+c.w,y2=c.y,mx=(x1+x2)/2;
   s+='<path d="M'+(x1+ox)+','+(y1+oy)+' C'+(mx+ox)+','+(y1+oy)+' '+(mx+ox)+','+(y2+oy)+' '+(x2+ox)+','+(y2+oy)+'" fill="none" stroke="'+c.col[1]+'" stroke-width="'+(c.d===1?3:2)+'" opacity=".75"/>';links(c)})})(root);
  vis.forEach(n=>{const d=Math.min(n.d,3),x=n.x+ox,y=n.y-n.h/2+oy,has=n.c&&n.d>0,op=isOpen(n);
   const fill=n.d===0?'#22303a':n.d===1?n.col[0]:n.d===2?'#fff':'#fffdf8',tc=n.d===0?'#fbf7ef':'#22303a',stroke=n.d===3?n.col[1]:'#22303a';
   s+='<g class="mmn'+(has?' mmc':'')+'" data-id="'+n.id+'"'+(has?' role="button" tabindex="0" aria-expanded="'+op+'"':'')+'>';
   if(n.d<=1)s+='<rect x="'+(x+3)+'" y="'+(y+3)+'" width="'+n.w+'" height="'+n.h+'" rx="10" fill="#22303a"/>';
   s+='<rect x="'+x+'" y="'+y+'" width="'+n.w+'" height="'+n.h+'" rx="10" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+(n.d===3?1.2:1.6)+'"/>';
   const tx=x+PADX+(has&&n.side===-1?22:0);
   n.lines.forEach((l,i)=>{s+='<text x="'+tx+'" y="'+(y+PADY+LH[d]*(i+1)-5)+'" style="font:'+FONT[d]+'" fill="'+tc+'">'+escH(l)+'</text>'});
   if(has){const cx=n.side===1?x+n.w-16:x+14;const cy=n.y+oy;s+='<circle cx="'+cx+'" cy="'+cy+'" r="9" fill="#fff" stroke="#22303a" stroke-width="1.4"/><line x1="'+(cx-4.5)+'" y1="'+cy+'" x2="'+(cx+4.5)+'" y2="'+cy+'" stroke="#22303a" stroke-width="2" stroke-linecap="round"/>'+(op?'':'<line x1="'+cx+'" y1="'+(cy-4.5)+'" x2="'+cx+'" y2="'+(cy+4.5)+'" stroke="#22303a" stroke-width="2" stroke-linecap="round"/>')}
   s+='</g>'});
  svg.innerHTML=s;
  if(keep&&before){const el=svg.querySelector('[data-id="'+keep.id+'"]');if(el){const r=el.getBoundingClientRect();wrap.scrollLeft+=r.left-before.x;wrap.scrollTop+=r.top-before.y}}
  $$('.mmc',svg).forEach(g=>{const n=vis.find(v=>v.id==g.dataset.id);const tog=()=>{S.fold['mm'+n.path]=!isOpen(n);save();render(n)};g.addEventListener('click',tog);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tog()}})});
  svg._center=()=>{wrap.scrollLeft=(ox*scale)+parseFloat(svg.style.marginLeft||0)-wrap.clientWidth/2;wrap.scrollTop=(oy*scale)+parseFloat(svg.style.marginTop||0)-wrap.clientHeight/2}}
 const all=(on)=>{(function w(n){if(n.d>0&&n.c)S.fold['mm'+n.path]=on;(n.c||[]).forEach(w)})(root);save();render();svg._center()};
 $('#mmopen').onclick=()=>all(true);$('#mmclose').onclick=()=>all(false);
 $('#mmin').onclick=()=>{scale=Math.min(2,scale*1.2);render();svg._center()};$('#mmout').onclick=()=>{scale=Math.max(.4,scale/1.2);render();svg._center()};
 $('#mmcenter').onclick=()=>svg._center();
 /* Ziehen mit der Maus (PC) */
 let drag=null,moved=false;wrap.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;drag={x:e.clientX,y:e.clientY,l:wrap.scrollLeft,t:wrap.scrollTop};moved=false});
 window.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!moved&&Math.hypot(dx,dy)>4){moved=true;wrap.classList.add('dragging')}if(moved){wrap.scrollLeft=drag.l-dx;wrap.scrollTop=drag.t-dy;e.preventDefault()}});
 window.addEventListener('pointerup',()=>{if(drag){drag=null;wrap.classList.remove('dragging');if(moved)setTimeout(()=>{moved=false},0)}});
 wrap.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault()}},true);
 wrap.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();scale=Math.max(.4,Math.min(2,scale*(e.deltaY<0?1.1:1/1.1)));render()}},{passive:false});
 let first=true;const show=()=>{render();if(first){first=false;svg._center()}};
 (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>{show();$$('nav button[data-t=mind]').forEach(b=>b.addEventListener('click',()=>setTimeout(()=>{render();svg._center()},30)))})})();

/* ================= Podcast: lange Folge, sobald hochgeladen ================= */
(function(){$$('[data-ep]').forEach(box=>{const src=box.dataset.ep;fetch(src,{method:'HEAD',cache:'no-store'}).then(r=>{if(r.ok){box.innerHTML='<audio controls preload="metadata" style="width:100%"><source src="'+src+'" type="audio/mp4">Dein Browser kann die Datei nicht abspielen – <a href="'+src+'">herunterladen</a>.</audio>'}}).catch(()=>{})})})();

/* ================= Probetest: interaktiv (Uhr, Antworten, automatische Auswertung) ================= */
function initTest(){const T=$('#test');if(!T||T.dataset.init)return;T.dataset.init=1;
 const specEl=$('#tspec',T);if(!specEl)return;const SPEC=JSON.parse(specEl.textContent);
 const DUR=45*60*1000,AUFG=$$('.aufg',T);
 if(!S.test)S.test={cur:{},runs:[]};if(!S.test.ia)S.test.ia={start:null,ans:{},done:false,adj:{}};const IA=()=>S.test.ia;
 const note=p=>p>=46?1:p>=38?2:p>=30?3:p>=22?4:p>=11?5:6;
 if(!window.TPDF)window.TPDF=async()=>{const r=await fetch('probetest.dat',{cache:'no-cache'});if(!r.ok)throw new Error('PDF fehlt');const t=(await r.text()).split('').reverse().join('');const raw=Uint8Array.from(atob(t),c=>c.charCodeAt(0)),k=new TextEncoder().encode('chem8b-probetest');return new Blob([raw.map((c,i)=>c^k[i%k.length])],{type:'application/pdf'})};
 const pdfOK=()=>solOn()&&(BETA||(S.test.runs||[]).some(r=>r.n<=2));
 const testerHtml=()=>BETA?'<div class="tester"><b>Tester:</b> <button class="btn" type="button" id="tn2">Versuch mit Note 2 eintragen</button></div>':'';
 const pdfHtml=()=>!solOn()?testerHtml():(pdfOK()?'<div class="row"><button class="btn dark" type="button" id="tpdf">Probetest als PDF'+((S.test.runs||[]).some(r=>r.n<=2)?' (freigeschaltet mit Note 2)':' (Tester-Zugang)')+'</button></div>':'<p class="small">Die PDF mit Lösung gibt es, sobald du einen Versuch mit <b>Note 2 oder besser</b> gespeichert hast.</p>')+testerHtml();
 const wirePdf=()=>{const t2=$('#tn2');if(t2)t2.onclick=()=>{S.test.runs.push({t:Date.now(),p:38,n:2,tester:true});save();render()};const b=$('#tpdf');if(b)b.onclick=async()=>{b.disabled=true;b.textContent='Lade …';try{const bl=await window.TPDF(),u=URL.createObjectURL(bl),a=document.createElement('a');a.href=u;a.download='Chemie8B_Probetest_45min_mit_Loesung.pdf';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);b.textContent='Heruntergeladen'}catch(e){b.textContent='Download fehlgeschlagen';b.disabled=false}}};
 // Lösungsschutz: unscharf, nur beim Gedrückthalten sichtbar, Wasserzeichen
 (function(){const lo=$('#loes');if(lo&&!lo.querySelector('.prot')){const w=document.createElement('div');w.className='prot';while(lo.firstChild)w.appendChild(lo.firstChild);lo.appendChild(w);const h=document.createElement('p');h.className='small';h.textContent='Gedrückt halten zum Lesen. Lässt du los oder wechselst du die App, wird die Lösung wieder unscharf.';lo.prepend(h)}
  const who=(typeof Sync!=='undefined'&&Sync.code?Sync.pretty(Sync.code):'ohne Sync-Code')+' · '+new Date().toLocaleString('de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="260" height="120"><text x="10" y="70" transform="rotate(-18 130 60)" font-family="sans-serif" font-size="15" font-weight="700" fill="rgba(226,85,63,0.22)">'+who.replace(/[<&]/g,'')+'</text></svg>';
  document.documentElement.style.setProperty('--wm','url("data:image/svg+xml,'+encodeURIComponent(svg)+'")');
  if(!window._protInit){window._protInit=1;const off=()=>$$('.prot.show').forEach(e=>e.classList.remove('show'));
   document.addEventListener('pointerdown',e=>{const p=e.target.closest&&e.target.closest('.prot');if(p&&!document.body.classList.contains('away'))p.classList.add('show')},true);
   ['pointerup','pointercancel','dragstart'].forEach(ev=>document.addEventListener(ev,off,true));document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('.prot'))e.preventDefault()});
   const away=on=>{document.body.classList.toggle('away',on);if(on)off()};window.addEventListener('blur',()=>away(true));window.addEventListener('focus',()=>away(false));document.addEventListener('visibilitychange',()=>away(document.hidden))}})();
 const fmt=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
 const r05=x=>Math.round(x*2)/2,fmtP=x=>String(Math.round(x*100)/100).replace('.',',');
 const has=(txt,list)=>list.some(k=>norm(txt).includes(k));
 // Antwortfelder unter jede Aufgabe
 SPEC.forEach((items,ai)=>{const box=document.createElement('div');box.className='tans';box.dataset.a=ai;
  box.innerHTML='<div class="tans-h">Deine Antworten</div>'+items.map(it=>{const id='ta-'+it.id,l='<label class="tl" for="'+id+'">'+it.l+'</label>';
   if(it.t==='choice')return '<div class="ti" data-i="'+it.id+'"><span class="tl">'+it.l+'</span><span class="row" style="margin:4px 0 0">'+it.o.map((o,k)=>'<button type="button" class="btn tc" data-v="'+k+'">'+o+'</button>').join('')+'</span><div class="tr"></div></div>';
   if(it.t==='select')return '<div class="ti" data-i="'+it.id+'">'+l+'<select id="'+id+'"><option value="">– bitte wählen –</option>'+it.o.map((o,k)=>'<option value="'+k+'">'+o+'</option>').join('')+'</select><div class="tr"></div></div>';
   if(it.t==='num3')return '<div class="ti" data-i="'+it.id+'"><span class="tl">'+it.l+'</span><span class="row" style="margin:4px 0 0">'+['p⁺','e⁻','n'].map((x,k)=>'<label class="n3">'+x+' <input class="inp" type="number" inputmode="numeric" min="0" max="300" data-k="'+k+'" aria-label="'+x+'"></label>').join('')+'</span><div class="tr"></div></div>';
   if(it.t==='free')return '<div class="ti" data-i="'+it.id+'">'+l+'<textarea class="inp" id="'+id+'" rows="3"></textarea><div class="tr"></div></div>';
   return '<div class="ti" data-i="'+it.id+'">'+l+'<input class="inp" id="'+id+'" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"'+(it.t==='formula'?' placeholder="z. B. Al2O3"':'')+'><div class="tr"></div></div>'}).join('');
  AUFG[ai].appendChild(box)});
 const bar=document.createElement('div');bar.className='tbar';T.insertBefore(bar,AUFG[0]);
 const res=document.createElement('div');res.id='tres';$('#showl').parentElement.before(res);
 const loesRow=$('#showl').parentElement;loesRow.style.display='none';$('#loes').style.display='none';
 // Antworten lesen/schreiben
 function fill(){const a=IA().ans;SPEC.flat().forEach(it=>{const el=$('[data-i="'+it.id+'"]',T),v=a[it.id];
  if(it.t==='choice')$$('.tc',el).forEach(b=>b.classList.toggle('dark',String(v)===b.dataset.v));
  else if(it.t==='num3')$$('input',el).forEach(i=>i.value=(v&&v[+i.dataset.k]!=null)?v[+i.dataset.k]:'');
  else{const f=$('#ta-'+it.id);if(f)f.value=v==null?'':v}})}
 let tSave=0;const put=(id,v)=>{IA().ans[id]=v;clearTimeout(tSave);tSave=setTimeout(save,700)};
 SPEC.flat().forEach(it=>{const el=$('[data-i="'+it.id+'"]',T);
  if(it.t==='choice')$$('.tc',el).forEach(b=>b.onclick=()=>{if(locked())return;put(it.id,+b.dataset.v);save();fill()});
  else if(it.t==='num3')$$('input',el).forEach(i=>i.oninput=()=>{const v=(IA().ans[it.id]||['','','']).slice();v[+i.dataset.k]=i.value;put(it.id,v)});
  else{const f=$('#ta-'+it.id);f.addEventListener(it.t==='select'?'change':'input',()=>put(it.id,f.value))}});
 const locked=()=>!IA().start||IA().done;
 function lockUI(){const l=locked();$$('.tans input,.tans select,.tans textarea,.tans .tc',T).forEach(e=>e.disabled=l);$$('.tans',T).forEach(b=>b.classList.toggle('off',!IA().start))}
 // Bewertung
 function grade(it,v){const s=v==null?'':v;
  if(it.t==='choice'||it.t==='select'){const ok=s!==''&&+s===it.a;return[ok?it.p:0,it.o[it.a]]}
  if(it.t==='text'){const ok=it.acc.includes(norm(s));return[ok?it.p:0,it.s]}
  if(it.t==='kw'){const ok=String(s).trim()&&it.g.every(g=>has(s,g));return[ok?it.p:0,it.s]}
  if(it.t==='formula'){const ok=unsub(s)===it.a;return[ok?it.p:0,sub(it.a)]}
  if(it.t==='num3'){const n=(s||[]).map(x=>x===''?NaN:+x);const ok=it.a.every((x,k)=>n[k]===x);return[ok?it.p:0,it.a[0]+' p⁺, '+it.a[1]+' e⁻, '+it.a[2]+' n']}
  if(it.t==='multi'){const c=it.g.filter(g=>has(s,g)).length;return[c>=it.need?it.p:0,it.s]}
  if(it.t==='set'){const f=(String(s).match(/[A-Z][a-z]?\s*[0-9₀-₉]+/g)||[]).map(x=>unsub(x));const c=new Set(f.filter(x=>it.items.includes(x))).size;return[c>=it.need?it.p:0,it.s]}
  if(it.t==='free'){const adj=(IA().adj||{})[it.id];const marks=it.c.map((c,k)=>adj&&adj[k]!=null?!!adj[k]:(String(s).trim()?has(s,c[1]):false));return[marks.filter(Boolean).length,it.c.map(c=>c[0]).join(' · '),marks]}
  return[0,'']}
 const maxOf=it=>it.t==='free'?it.c.length:it.p;
 function evaluate(){const a=IA().ans;let tot=0;const per=SPEC.map(items=>{let p=0,m=0;items.forEach(it=>{p+=grade(it,a[it.id])[0];m+=maxOf(it)});tot+=p;return[p,m]});return{tot:r05(tot),per}}
 function showResults(){const sol=solOn(),a=IA().ans,{tot,per}=evaluate();
  SPEC.forEach((items,ai)=>{items.forEach(it=>{const el=$('[data-i="'+it.id+'"]',T),tr=$('.tr',el),[p,s,marks]=grade(it,a[it.id]);el.classList.remove('ok','no','part');
   if(!sol){tr.innerHTML='';return}
   const full=p>=maxOf(it)-1e-9;el.classList.add(full?'ok':p>0?'part':'no');
   if(it.t==='free'){tr.innerHTML='<div class="small">Prüf selbst, was in deiner Antwort steckt (vorgeschlagen anhand von Fachbegriffen). Kriterium gedrückt halten zum Lesen:</div>'+it.c.map((c,k)=>'<label class="crit"><input type="checkbox" data-f="'+it.id+'" data-k="'+k+'"'+(marks[k]?' checked':'')+'> <span class="prot inl">'+c[0]+'</span> <b>1 P</b></label>').join('')+'<div class="tp">'+fmtP(p)+' / '+maxOf(it)+' P</div>'}
   else tr.innerHTML=(full?'<b class="okc">✔ richtig</b>':'<b class="noc">✘ '+(p>0?'teilweise':'falsch')+'</b> · Richtig: <span class="prot inl">'+s+'</span>')+' <span class="tp">'+fmtP(p)+' / '+fmtP(it.p)+' P</span>'});
   const sc=$('.tans-h',$('.tans[data-a="'+ai+'"]',T));sc.innerHTML=sol?'Aufgabe '+(ai+1)+': <b>'+fmtP(r05(per[ai][0]))+' / '+per[ai][1]+' P</b>':'Deine Antworten'});
  $$('input[data-f]',T).forEach(cb=>cb.onchange=()=>{const A=IA();A.adj=A.adj||{};const o=A.adj[cb.dataset.f]||(A.adj[cb.dataset.f]={});o[cb.dataset.k]=cb.checked;save();showResults()});
  res.innerHTML=sol?'<div class="panel lab"><h4>Ergebnis</h4><div class="big">'+fmtP(tot)+' / 53 Punkte · Note '+note(tot)+'</div><p class="small">Automatisch ausgewertet. Bei Erklär-Aufgaben kannst du die Häkchen anpassen – die Punkte rechnen sich sofort neu. Notenschlüssel als Orientierung: 1 ab 46, 2 ab 38, 3 ab 30, 4 ab 22, 5 ab 11.</p><div class="row"><button class="btn green" type="button" id="tsv">Ergebnis speichern</button><button class="btn" type="button" id="tnew">Neuer Versuch</button></div>'+pdfHtml()+runsHtml()+'</div>':'<div class="panel"><h4>Abgegeben</h4><p>Deine Antworten sind gespeichert. Die Auswertung ist in den Einstellungen ausgeschaltet.</p><div class="row"><button class="btn" type="button" id="tnew">Neuer Versuch</button></div></div>';
  wirePdf();const sv=$('#tsv');if(sv)sv.onclick=()=>{const r=evaluate();S.test.runs.push({t:Date.now(),p:r.tot,n:note(r.tot)});save();sv.disabled=true;sv.textContent='Gespeichert';showResults()};
  wireNew();
  loesRow.style.display=sol?'':'none'}
 const runsHtml=()=>S.test.runs.length?'<h4 style="margin-top:12px">Bisherige Versuche</h4><ul class="mlist">'+S.test.runs.slice().reverse().map(r=>'<li><span class="grow">'+new Date(r.t).toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric'})+' · '+fmtP(r.p)+' / 53 Punkte</span><b>Note '+r.n+'</b></li>').join('')+'</ul>':'';
 function submit(){const A=IA();if(A.done)return;A.done=true;A.end=Date.now();save();render()}
 let tick=0;
 const allowLeave=()=>BETA&&S.settings&&S.settings.leave===true;
 function setLock(on){document.body.classList.toggle('tlock',on);$$('nav button').forEach(b=>{if(b.dataset.t!=='test')b.disabled=on});if(on&&!$('#test.on'))showTab('test')}
 if(!window._leaveCnt){window._leaveCnt=1;document.addEventListener('visibilitychange',()=>{const A=S.test&&S.test.ia;if(document.hidden&&A&&A.start&&!A.done){A.leaves=(A.leaves||0)+1;save()}})}
 const paperPdf=()=>'<button class="btn" type="button" id="tpdf0">Aufgabenblatt als PDF (ohne Lösungen)</button>';
 const wirePdf0=()=>{const b=$('#tpdf0');if(b)b.onclick=async()=>{b.disabled=true;const old=b.textContent;b.textContent='Lade …';try{const bl=await window.TPDF0(),u=URL.createObjectURL(bl),a=document.createElement('a');a.href=u;a.download='Chemie8B_Probetest_45min_Aufgaben.pdf';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);b.textContent=old}catch(e){b.textContent='Download fehlgeschlagen'}b.disabled=false}};
 if(!window.TPDF0)window.TPDF0=async()=>{const r=await fetch('pdf/Chemie8B_Probetest_45min_Aufgaben.pdf',{cache:'no-cache'});if(!r.ok)throw new Error('fehlt');return await r.blob()};
 let wake=null;const keepAwake=async on=>{try{if(on&&!wake&&navigator.wakeLock)wake=await navigator.wakeLock.request('screen');if(!on&&wake){await wake.release();wake=null}}catch(e){}};
 const showQ=on=>{AUFG.forEach(a=>a.style.display=on?'':'none');const h=$('#test .head');};
 function paperScore(){const A=IA(),P=A.ppts||{};const maxs=SPEC.map(items=>items.reduce((m,it)=>m+maxOf(it),0));const sum=r05(maxs.reduce((x,m,ai)=>x+Math.min(m,+P[ai]||0),0));
  res.innerHTML='<div class="panel lab"><h4>Deine Punkte eintragen <small>Mit der Musterlösung dein Blatt korrigieren und pro Aufgabe die Punkte eintragen.</small></h4><div class="tw"><table><tr><th>Aufgabe</th><th>Punkte</th></tr>'+maxs.map((m,ai)=>'<tr><td>'+(ai+1)+'. '+AUFG[ai].querySelector('h4').firstChild.textContent.replace(/^\d+\.\s*/,'')+'</td><td style="white-space:nowrap"><input class="inp" style="width:72px;margin-right:6px" type="number" inputmode="decimal" min="0" max="'+m+'" step="0.5" data-pp="'+ai+'" value="'+(P[ai]??'')+'"> / '+m+'</td></tr>').join('')+'</table></div><div class="big" id="ppsum">'+fmtP(sum)+' / 53 Punkte · Note '+note(sum)+'</div><div class="row"><button class="btn green" type="button" id="tsv">Ergebnis speichern</button><button class="btn" type="button" id="tnew">Neuer Versuch</button></div>'+pdfHtml()+runsHtml()+'</div>';
  $$('input[data-pp]',res).forEach(inp=>inp.oninput=()=>{const A2=IA();A2.ppts=Object.assign({},A2.ppts);A2.ppts[inp.dataset.pp]=inp.value;save();const s2=r05(maxs.reduce((x,m,ai)=>x+Math.min(m,+A2.ppts[ai]||0),0));$('#ppsum').textContent=fmtP(s2)+' / 53 Punkte · Note '+note(s2)});
  wirePdf();const sv=$('#tsv');sv.onclick=()=>{const P2=IA().ppts||{};const p=r05(maxs.reduce((x,m,ai)=>x+Math.min(m,+P2[ai]||0),0));S.test.runs.push({t:Date.now(),p,n:note(p),paper:true});save();sv.disabled=true;sv.textContent='Gespeichert';paperScore()};
  wireNew()}
 function wireNew(){const b=$('#tnew');if(b)b.onclick=()=>{if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Wirklich neu anfangen?';b.classList.add('red');return}S.test.ia={start:null,ans:{},done:false,adj:{}};save();fill();render()}}
 function render(){const A=IA();clearInterval(tick);lockUI();const run=!!(A.start&&!A.done);setLock(run&&!allowLeave());keepAwake(run&&A.mode==='paper');
  const big=$('#tbig');if(big)big.remove();showQ(true);$$('.tans',T).forEach(b=>b.style.display=A.mode==='paper'?'none':'');
  const testerFree=()=>BETA&&!allowLeave()?'<button class="btn" type="button" id="tleave">Tester: Reiter freigeben</button>':'';
  const wireFree=()=>{const tl=$('#tleave');if(tl)tl.onclick=()=>betaSet('leave',true)};
  if(!A.start){bar.className='tbar';bar.innerHTML='<div><b>Bereit?</b> 45 Minuten, 53 Punkte. Während des Tests sind die anderen Reiter gesperrt.</div><span class="row" style="margin:0"><button class="btn green" type="button" id="tgo">Online lösen</button><button class="btn dark" type="button" id="tpaper">Auf Papier lösen</button></span>';
   $('#tgo').onclick=()=>{Object.assign(IA(),{start:Date.now(),done:false,mode:'online'});save();render()};
   $('#tpaper').onclick=()=>{bar.innerHTML='<div><b>Auf Papier:</b> 1. Aufgabenblatt drucken (oder auf einem zweiten Gerät öffnen). 2. Uhr starten. Die Lösungen gibt es erst, wenn die 45 Minuten um sind.</div><span class="row" style="margin:0">'+paperPdf()+'<button class="btn green" type="button" id="tpgo">Uhr starten</button><button class="btn" type="button" id="tback">Zurück</button></span>';wirePdf0();
    $('#tpgo').onclick=()=>{Object.assign(IA(),{start:Date.now(),done:false,mode:'paper',ppts:{}});save();render()};$('#tback').onclick=render};
   res.innerHTML='<div class="panel"><div class="row">'+paperPdf()+'</div>'+(solOn()?pdfHtml()+runsHtml():'')+'</div>';wirePdf0();wirePdf();
   $$('.tr',T).forEach(e=>e.innerHTML='');$$('.ti',T).forEach(e=>e.classList.remove('ok','no','part'));loesRow.style.display='none';$('#loes').style.display='none';return}
  if(A.mode==='paper'){const solAt=A.start+DUR;
   if(!A.done){showQ(false);bar.className='tbar run';bar.innerHTML='<div><b>Papier-Modus</b><div class="small">'+(allowLeave()?'Tester: andere Reiter erlaubt':'Andere Reiter sind bis zum Ende gesperrt.')+'</div></div><span class="row" style="margin:0">'+testerFree()+'<button class="btn red" type="button" id="tsub">Fertig</button></span>';wireFree();
    const bg=document.createElement('div');bg.id='tbig';bg.innerHTML='<div class="bigclock" id="bclk">'+fmt(solAt-Date.now())+'</div><div class="small">Restzeit</div><div class="row center"><button class="btn" type="button" id="tfs">Vollbild</button>'+paperPdf()+'</div>';bar.after(bg);wirePdf0();
    $('#tfs').onclick=()=>{const el=$('#tbig');if(document.fullscreenElement)document.exitFullscreen();else if(el.requestFullscreen)el.requestFullscreen().catch(()=>{});else if(el.webkitRequestFullscreen)el.webkitRequestFullscreen()};
    $('#tsub').onclick=()=>{const b=$('#tsub');if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Wirklich fertig?';return}if(document.fullscreenElement)document.exitFullscreen();submit()};
    const upd=()=>{const left=solAt-Date.now();if(left<=0){if(document.fullscreenElement)document.exitFullscreen();submit();return}const c=$('#bclk');if(c){c.textContent=fmt(left);c.classList.toggle('warn',left<5*60000)}};upd();tick=setInterval(upd,1000);res.innerHTML='';loesRow.style.display='none';$('#loes').style.display='none';return}
   const wait=solAt-Date.now();
   if(wait>0){showQ(false);bar.className='tbar';bar.innerHTML='<div><b>Fertig!</b> Die Lösungen gibt es erst nach Ablauf der 45 Minuten – noch <b class="clock">'+fmt(wait)+'</b>.</div>';res.innerHTML='';loesRow.style.display='none';$('#loes').style.display='none';tick=setInterval(()=>{const w=solAt-Date.now();if(w<=0)render();else{const c=$('.clock',bar);if(c)c.textContent=fmt(w)}},1000);return}
   bar.className='tbar';bar.innerHTML='<div>Zeit um – jetzt korrigieren.'+(A.leaves?' <span class="small">Währenddessen '+A.leaves+'× die Seite verlassen.</span>':'')+'</div>';
   if(!solOn()){res.innerHTML='<div class="panel"><h4>Fertig</h4><p>Die Lösungen sind in den Einstellungen ausgeschaltet.</p><div class="row"><button class="btn" type="button" id="tnew">Neuer Versuch</button></div></div>';wireNew();loesRow.style.display='none';return}
   loesRow.style.display='';paperScore();return}
  if(!A.done){const upd=()=>{const left=A.start+DUR-Date.now();if(left<=0){submit();return}bar.className='tbar run'+(left<5*60000?' warn':'');bar.innerHTML='<div>Restzeit <b class="clock">'+fmt(left)+'</b>'+(allowLeave()?'<div class="small">Tester: andere Reiter erlaubt</div>':'<div class="small">Andere Reiter sind bis zur Abgabe gesperrt.</div>')+'</div><span class="row" style="margin:0">'+testerFree()+'<button class="btn red" type="button" id="tsub">Abgeben</button></span>';wireFree();$('#tsub').onclick=()=>{const b=$('#tsub');if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Wirklich abgeben?';return}submit()}};
   upd();tick=setInterval(()=>{const c=$('.clock',bar);const left=A.start+DUR-Date.now();if(left<=0){submit();return}if(c)c.textContent=fmt(left);bar.classList.toggle('warn',left<5*60000)},1000);res.innerHTML='';$$('.tr',T).forEach(e=>e.innerHTML='');return}
  const used=Math.min(DUR,(A.end||Date.now())-A.start);bar.className='tbar';bar.innerHTML='<div>Abgegeben nach <b>'+fmt(used)+'</b> Minuten.'+(A.leaves?' <span class="small">Während des Tests '+A.leaves+'× die Seite verlassen.</span>':'')+'</div>';showResults()}
 fill();render();T._render=render;
 const SL=$('#showl');if(SL)SL.onclick=()=>{const l=$('#loes'),s=l.style.display!=='block';l.style.display=s?'block':'none';SL.textContent=s?'Musterlösung verstecken':'Musterlösung anzeigen'};
}
initTest();
/* ================= Tester-Zugang (nur für freigeschaltete Sync-Codes, verschlüsselt) ================= */
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function betaUnlock(code){if(!code||!window.crypto||!crypto.subtle||typeof BETAV!=='string'||!BETAV)return null;let B;
 try{const r=await fetch('beta.json?v='+BETAV,{cache:'no-cache'});if(!r.ok)return null;B=await r.json()}catch(e){return null}
 try{const enc=new TextEncoder(),base=await crypto.subtle.importKey('raw',enc.encode(code),'PBKDF2',false,['deriveKey']);
  for(const k of B.keys){try{const wk=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(k.salt),iterations:B.it,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
   const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(k.iv)},wk,b64(k.wk));const ck=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);
   const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(B.iv)},ck,b64(B.ct));return JSON.parse(new TextDecoder().decode(pt))}catch(e){}}}catch(e){}
 return null}
function betaSet(k,v){S.settings=Object.assign({test:true,sol:true},S.settings||{});S.settings[k]=v;save();
 const go=()=>location.reload();if(Sync.code&&FB){clearTimeout(Sync.timer);Sync.push().then(go,go)}else go()}
function injectTest(p){if($('#test')||!p.html)return;
 const nb=document.createElement('button');nb.type='button';nb.dataset.t='test';nb.textContent='Probetest';const after=$('nav button[data-t=game]');after.after(nb);nb.addEventListener('click',()=>showTab('test'));
 const wrap=document.createElement('div');wrap.innerHTML=p.html;const sec=wrap.firstElementChild;$('#pod').before(sec);
 if(p.pdf)window.TPDF=async()=>new Blob([b64(p.pdf)],{type:'application/pdf'});
 if(p.pdf0)window.TPDF0=async()=>new Blob([b64(p.pdf0)],{type:'application/pdf'});
 initTest();if(location.hash==='#test')showTab('test')}
function betaPanel(){const el=$('#sync');if(!el||!BETA)return;const st=Object.assign({test:true,sol:true,prot:true},S.settings||{});
 const sw=(id,on,t)=>'<button class="switch" type="button" id="'+id+'" aria-pressed="'+on+'"><span class="knob"></span><span>'+t+': '+(on?'an':'aus')+'</span></button>';
 const d=document.createElement('div');d.className='panel lab';d.innerHTML='<h4>Tester-Einstellungen <small>Nur sichtbar mit deinem freigeschalteten Code. Gilt für alle Geräte mit diesem Code.</small></h4><div class="row">'+sw('bt',st.test!==false,'Probetest anzeigen')+'</div><div class="row">'+sw('bs',st.sol!==false,'Lösungen anzeigen')+'</div><div class="row">'+sw('bp',st.prot!==false,'Lösungsschutz (unscharf)')+'</div><div class="row">'+sw('bl',st.leave===true,'Während des Tests andere Reiter erlauben')+'</div><p class="small">„Lösungen aus“: Mini-Quiz und Physik-oder-Chemie zeigen kein Richtig/Falsch mehr, im Probetest verschwindet die Lösung.</p><h4 style="margin-top:12px">Lernpunkte zum Testen</h4><p>Du hast <b>'+S.game.lp+'</b> Lernpunkte · Spielzeit '+Math.floor(S.game.bank/60)+':'+String(S.game.bank%60).padStart(2,'0')+'</p><div class="row"><button class="btn" type="button" data-lp="10">+10 Lernpunkte</button><button class="btn" type="button" data-lp="40">+40 Lernpunkte</button></div><div class="row"><button class="btn" type="button" id="gun">Spiel sofort freischalten</button><button class="btn" type="button" id="gfill">Spielzeit auf 10 Min. auffüllen</button></div><h4 style="margin-top:12px">Probetest</h4><div class="row"><button class="btn" type="button" id="tpdf2">PDF direkt öffnen</button><button class="btn" type="button" id="tn2b">Versuch mit Note 2 eintragen</button><button class="btn" type="button" id="t1m">Test-Uhr auf 1 Minute</button><button class="btn" type="button" id="treset">Test zurücksetzen</button></div><p class="small status" id="tst"></p>';
 el.appendChild(d);
 $('#bt',d).onclick=()=>betaSet('test',!(st.test!==false));$('#bs',d).onclick=()=>betaSet('sol',!(st.sol!==false));$('#bp',d).onclick=()=>betaSet('prot',!(st.prot!==false));$('#bl',d).onclick=()=>betaSet('leave',!(st.leave===true));
 const msg=t=>{$('#tst',d).textContent=t};
 $('#gun',d).onclick=()=>{S.game.unlocked=true;if(S.game.bank<GAME.START)S.game.bank=GAME.START;save();ui.render();if(window.gameRefresh)window.gameRefresh()};
 $('#gfill',d).onclick=()=>{S.game.unlocked=true;S.game.bank=GAME.MAXB;save();ui.render();if(window.gameRefresh)window.gameRefresh()};
 $('#tpdf2',d).onclick=async()=>{if(!window.TPDF){msg('Probetest ist gerade ausgeblendet oder noch nicht geladen.');return}try{const u=URL.createObjectURL(await window.TPDF());window.open(u,'_blank')||(location.href=u)}catch(e){msg('PDF konnte nicht geladen werden.')}};
 $('#tn2b',d).onclick=()=>{S.test.runs.push({t:Date.now(),p:38,n:2,tester:true});save();const T=$('#test');if(T&&T._render)T._render();msg('Versuch mit Note 2 eingetragen.')};
 $('#t1m',d).onclick=()=>{const A=S.test.ia;if(!A||!A.start||(A.done&&A.mode!=='paper')){msg('Erst den Test starten, dann geht das.');return}A.start=Date.now()-45*60*1000+60*1000;save();const T=$('#test');if(T&&T._render)T._render();msg('Noch 1 Minute auf der Uhr.')};
 const tr2=$('#treset',d);tr2.onclick=()=>{if(!tr2.dataset.sure){tr2.dataset.sure=1;tr2.textContent='Antworten und Versuche löschen?';tr2.classList.add('red');return}S.test={cur:{},runs:[],ia:{start:null,ans:{},done:false,adj:{}}};save();location.reload()};
 $$('[data-lp]',d).forEach(b=>b.onclick=()=>{earn(+b.dataset.lp);save();ui.render()})}
(async function(){if(!Sync.code)return;const p=await betaUnlock(Sync.code);if(!p)return;BETA=true;
 if(!S.settings)S.settings={test:true,sol:true};
 document.body.classList.toggle('noprot',S.settings.prot===false);
 const orig=ui.render.bind(ui);ui.render=function(){orig();betaPanel()};ui.render();
 if(S.settings.test!==false)injectTest(p);else{const t=$('#test'),nb=$('nav button[data-t=test]');if(t)t.remove();if(nb)nb.remove();if(location.hash==='#test')showTab('sum')}
 if($('#test')&&$('#test')._render)$('#test')._render();
 if(!solOn()){$$('.quiz').forEach(renderQuiz);const so=$('[data-w=sort]');if(so&&so._r)so._r();if(window.trRefresh)window.trRefresh()}})();

})();
