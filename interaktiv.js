/* Interaktiv-Modus für die Chemie-Lernseite */
(function(){
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const norm=s=>s.toLowerCase().replace(/[\s\-–_.,]/g,'').replace(/[₀-₉]/g,d=>'0123456789'['₀₁₂₃₄₅₆₇₈₉'.indexOf(d)]).replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss');

/* ---------- Styles ---------- */
const st=document.createElement('style');st.textContent=`
#ixbar{display:flex;align-items:center;gap:10px;margin:0 0 10px;flex-wrap:wrap}
.sw{position:relative;width:52px;height:28px;background:#5c8fa6;border-radius:14px;cursor:pointer;border:0;flex:none}
.sw::after{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:left .2s}
body.ix .sw{background:#2e8b57} body.ix .sw::after{left:27px}
#ixlabel{font-weight:bold}
.ixonly{display:none!important} body.ix .ixonly{display:revert!important}
body.ix #sum b.gap{background:#0b4f6c;color:transparent;border-radius:4px;cursor:pointer;padding:0 3px;user-select:none;transition:all .2s}
body.ix #sum b.gap.open{background:#d9f0d9;color:#1d1d1f}
.ixtools{position:sticky;top:0;z-index:5;background:#fff;padding:8px 0;border-bottom:1px solid #e3e8eb;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.ixtools button,.qz button,.tr button{background:#0b4f6c;color:#fff;border:0;border-radius:8px;padding:7px 12px;cursor:pointer;font-size:10.5pt}
.prog{flex:1;min-width:120px;height:10px;background:#e3e8eb;border-radius:5px;overflow:hidden}.prog>i{display:block;height:100%;background:#2e8b57;width:0;transition:width .3s}
.qz{border:2px solid #9cc7d8;border-radius:10px;padding:10px 14px;margin:14px 0;background:#f3f9fc}
.qz h5{margin:0 0 6px;color:#0b4f6c;font-size:11pt}
.qq{margin:10px 0}.qq p{margin:0 0 6px;font-weight:bold}
.opt{display:block;width:100%;text-align:left;background:#fff!important;color:#1d1d1f!important;border:1.5px solid #9aa7b0!important;margin:4px 0;border-radius:8px}
.opt.ok{background:#d9f0d9!important;border-color:#2e8b57!important}.opt.no{background:#fdecea!important;border-color:#c0392b!important}
.fb{font-size:10pt;margin-top:4px}
.tr{border:2px solid #9cc7d8;border-radius:10px;padding:12px 14px;margin:12px 0}
.tr h3{margin-top:0}
.tr input{font-size:13pt;padding:8px;border:1.5px solid #9aa7b0;border-radius:8px;width:100%;max-width:340px;box-sizing:border-box}
.tr .task{font-size:13pt;margin:8px 0}
.res{margin-top:8px;font-weight:bold}.res.ok{color:#2e8b57}.res.no{color:#c0392b}
.score{float:right;color:#555;font-weight:normal;font-size:10pt}
#typeAns{width:100%;max-width:520px;display:block;margin:8px auto;font-size:11pt;padding:8px;border:1.5px solid #9aa7b0;border-radius:8px;box-sizing:border-box;min-height:56px}
`;document.head.appendChild(st);

/* ---------- Schalter ---------- */
const bar=document.createElement('div');bar.id='ixbar';
bar.innerHTML='<button class="sw" id="ixsw" aria-label="Interaktiv-Modus umschalten"></button><span id="ixlabel">Interaktiv-Modus</span><span style="opacity:.8;font-size:9.5pt">Lückentext, Quizze, Trainer</span>';
const hdr=$('header');hdr.insertBefore(bar,$('header nav'));
bar.style.color='#fff';
function setMode(on){document.body.classList.toggle('ix',on);LS.set('ixmode',on?'1':'0');$('#ixlabel').textContent='Interaktiv-Modus: '+(on?'an':'aus');updProg();if(!on&&$('#trainer')&&$('#trainer').classList.contains('on')){$('nav button').click()}}
$('#ixsw').onclick=()=>setMode(!document.body.classList.contains('ix'));

/* ---------- Lückentext in der Zusammenfassung ---------- */
const sum=$('#sum');
const tools=document.createElement('div');tools.className='ixtools ixonly';
tools.innerHTML='<b>Lückentext:</b> tippe auf die dunklen Felder <div class="prog"><i id="pbar"></i></div><span id="ptxt"></span><button id="allopen">Alle aufdecken</button><button id="allclose">Neu verdecken</button>';
sum.insertBefore(tools,sum.firstChild);
const gaps=$$('#sum b').filter(b=>!b.closest('.ixtools')&&!b.closest('.qz')&&b.textContent.trim().length>1&&!/[:?]\s*$/.test(b.textContent.trim())&&!(b.parentElement.tagName==='TD'&&b.parentElement.textContent.trim()===b.textContent.trim()&&b.parentElement.cellIndex===0));
gaps.forEach(b=>{b.classList.add('gap');b.onclick=()=>{if(document.body.classList.contains('ix')){b.classList.toggle('open');updProg()}}});
function updProg(){const o=gaps.filter(b=>b.classList.contains('open')).length;$('#pbar').style.width=(100*o/gaps.length)+'%';$('#ptxt').textContent=o+' / '+gaps.length}
$('#allopen').onclick=()=>{gaps.forEach(b=>b.classList.add('open'));updProg()};
$('#allclose').onclick=()=>{gaps.forEach(b=>b.classList.remove('open'));updProg()};

/* ---------- Quizfragen ---------- */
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
let qTotal=0,qRight=0;
function quizBox(key,title){const d=document.createElement('div');d.className='qz ixonly';d.innerHTML='<h5>Mini-Quiz: '+title+' <span class="score"></span></h5>';
 Q[key].forEach(([q,opts,ok,why])=>{const w=document.createElement('div');w.className='qq';w.innerHTML='<p>'+q+'</p>';const fb=document.createElement('div');fb.className='fb';
  opts.forEach((o,i)=>{const b=document.createElement('button');b.className='opt';b.innerHTML=o;b.onclick=()=>{if(w.dataset.done)return;w.dataset.done=1;qTotal++;if(i===ok)qRight++;
   b.classList.add(i===ok?'ok':'no');w.querySelectorAll('.opt')[ok].classList.add('ok');fb.innerHTML=(i===ok?'✔ Richtig! ':'✘ Leider falsch. ')+why;
   const sc=d.querySelectorAll('.qq[data-done]').length,r=d.querySelectorAll('.opt.ok:not(.no)').length;d.querySelector('.score').textContent=sc+' von '+Q[key].length+' beantwortet'};w.appendChild(b)});
  w.appendChild(fb);d.appendChild(w)});
 const rb=document.createElement('button');rb.textContent='Quiz zurücksetzen';rb.onclick=()=>{const n=quizBox(key,title);d.replaceWith(n)};d.appendChild(rb);return d}
const h2s=$$('#sum h2');
h2s.forEach((h,i)=>{const key=(h.textContent.match(/^(\d)/)||[])[1];if(!Q[key])return;const title=h.textContent.replace(/^\d\s*·\s*/,'');
 let end=h2s[i+1]||null;const box=quizBox(key,title);if(end)end.parentNode.insertBefore(box,end);else sum.appendChild(box)});

/* ---------- Trainer-Tab ---------- */
const nav=$('header nav');const tb=document.createElement('button');tb.dataset.t='trainer';tb.textContent='Trainer';tb.className='ixonly';nav.insertBefore(tb,nav.children[2]||null);
const sec=document.createElement('section');sec.className='tab';sec.id='trainer';$('#cards').after(sec);
tb.onclick=()=>{$$('nav button,section.tab').forEach(e=>e.classList.remove('on'));tb.classList.add('on');sec.classList.add('on');scrollTo(0,0)};
const T=[['t1','Formel-Trainer (Kreuzschema)','Formel, z. B. Al2O3'],['t5','Name → Formel','Formel, z. B. N2O5'],['t2','Formel → Name','Name, z. B. Kohlenstoffdioxid'],['t6','Bindigkeit','Zahl, z. B. 3 oder III'],['t3','Atombau','Protonen Elektronen Neutronen – z. B. 3 3 4'],['t7','Periodensystem','Symbol oder Name, z. B. Al'],['t8','Elementsymbole','Symbol, z. B. Na'],['t4','Nachweise','Antwort eintippen']];
sec.innerHTML='<p>Tippe deine Antwort ein und drück Enter oder „Prüfen“. Tiefgestellte Zahlen einfach normal schreiben (Al2O3). „Nächste“ gibt eine neue Zufallsaufgabe.</p>'+T.map(([id,t,ph])=>`<div class="tr" id="${id}"><h3>${t} <span class="score"></span></h3><div class="task"></div><input placeholder="${ph}" autocomplete="off" autocapitalize="off" spellcheck="false"><p><button class="chk">Prüfen</button> <button class="nx">Nächste</button> <button class="hp">Tipp</button></p><div class="res"></div></div>`).join('');
const RM={'1':'I','2':'II','3':'III','4':'IV','5':'V','6':'VI','7':'VII','8':'VIII'};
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
const SY=E.map(e=>[e[0],e[1]]).concat(XS);
const BI={1:1,2:2,3:3,4:4,5:3,6:2,7:1,8:0};
const sub=f=>f.replace(/(\d+)/g,'<sub>$1</sub>');
const unsub=v=>v.replace(/\s/g,'').replace(/[₀-₉]/g,d=>'0123456789'['₀₁₂₃₄₅₆₇₈₉'.indexOf(d)]);
const romToNum=v=>{const r={'0':0,'i':1,'ii':2,'iii':3,'iv':4,'null':0,'o':0};v=v.trim().toLowerCase();return /^\d+$/.test(v)?+v:(v in r?r[v]:NaN)};
function trainer(id,list,show,check,hint){const box=$('#'+id),inp=box.querySelector('input'),res=box.querySelector('.res'),sc=box.querySelector('.score');let cur,last=-1,ok=0,all=0,tried=false;
 function next(){let i;do{i=Math.floor(Math.random()*list.length)}while(list.length>1&&i===last);last=i;cur=list[i];box.querySelector('.task').innerHTML=show(cur);inp.value='';res.textContent='';res.className='res';tried=false}
 function chk(){if(!inp.value.trim())return;const [good,sol]=check(cur,inp.value);if(!tried){all++;if(good)ok++;tried=true}sc.textContent=ok+' / '+all+' richtig · '+list.length+' Aufgaben';res.className='res '+(good?'ok':'no');res.innerHTML=good?'✔ Richtig! Enter = nächste Aufgabe':'✘ Nicht ganz. Lösung: '+sol;if(good)inp.dataset.next=1}
 box.querySelector('.chk').onclick=chk;box.querySelector('.nx').onclick=()=>{next();inp.focus({preventScroll:true})};box.querySelector('.hp').onclick=()=>{res.className='res';res.textContent='Tipp: '+hint(cur)};
 inp.onkeydown=e=>{if(e.key==='Enter'){if(inp.dataset.next){delete inp.dataset.next;next()}else chk()}};inp.oninput=()=>{delete inp.dataset.next};next();sc.textContent=list.length+' Aufgaben'}
trainer('t1',F,c=>'Formel für: <b>'+c[0]+'</b>',(c,v)=>[unsub(v)===c[1],sub(c[1])],c=>'Bindigkeiten über Kreuz als Index, dann kürzen, wenn möglich.');
trainer('t5',N,c=>'Formel für <b>'+c[1]+'</b>',(c,v)=>[unsub(v)===unsub(c[0]),c[0]],c=>'mono 1 · di 2 · tri 3 · tetra 4 · penta 5 · hexa 6');
trainer('t2',N,c=>'Wie heißt <b>'+c[0]+'</b>?',(c,v)=>[norm(v)===norm(c[1])||(c[1].startsWith('Di')===false&&norm(v)===norm(c[1].replace('mono','mon'))),c[1]],c=>'Erstes Element ohne „mono“; Endungen -oxid, -hydrid, -sulfid, -nitrid, -carbid, -phosphid, sonst Stamm + id.');
trainer('t6',E.filter(e=>e[3]<=5),c=>'Welche Bindigkeit hat <b>'+c[1]+' ('+c[0]+')</b>? <span style="font-size:9.5pt;color:#555">('+RM[c[2]]+'. Hauptgruppe)</span>',(c,v)=>[romToNum(v)===BI[c[2]],String(BI[c[2]])+' (' +(['0','I','II','III','IV'][BI[c[2]]])+')'],c=>'Hauptgruppe I bis IV: wie die Nummer; ab V wieder runter: 3, 2, 1, 0.');
trainer('t3',A,c=>'Wie viele Protonen, Elektronen und Neutronen hat <b style="font-size:16pt">'+c[0]+'</b>?',(c,v)=>{const n=(v.match(/\d+/g)||[]).map(Number);const s=[c[2],c[2],c[1]-c[2]];return[n.length===3&&n.every((x,i)=>x===s[i]),s[0]+' p⁺, '+s[1]+' e⁻, '+s[2]+' n']},c=>'Protonen = Elektronen = Ordnungszahl (unten); Neutronen = Massenzahl (oben) − Ordnungszahl');
trainer('t7',E,c=>'Welches Element steht in der <b>'+RM[c[2]]+'. Hauptgruppe, '+c[3]+'. Periode</b>?',(c,v)=>[norm(v)===norm(c[0])||norm(v)===norm(c[1]),c[1]+' ('+c[0]+')'],c=>'Hauptgruppe = Spalte, Periode = Zeile. Elementfamilie: '+['','Alkalimetalle','Erdalkalimetalle','Bor-Gruppe','Kohlenstoff-Gruppe','Stickstoff-Gruppe','Chalkogene','Halogene','Edelgase'][c[2]]);
trainer('t8',SY,c=>Math.random()<.5?(c.q='s','Elementsymbol von <b>'+c[1]+'</b>?'):(c.q='n','Welches Element hat das Symbol <b>'+c[0]+'</b>?'),(c,v)=>c.q==='s'?[v.trim()===c[0],c[0]+' (Groß-/Kleinschreibung beachten!)']:[norm(v)===norm(c[1]),c[1]],c=>c.q==='s'?'Erster Buchstabe groß, zweiter klein':'Beginnt mit „'+c[1][0]+'“');
trainer('t4',W,c=>c[0],(c,v)=>[c[1].includes(norm(v)),c[2]],c=>c[3]);
/* ---------- Karteikarten: erst selbst antworten ---------- */
const ta=document.createElement('textarea');ta.id='typeAns';ta.className='ixonly';ta.placeholder='Interaktiv: schreib deine Antwort hier rein, dann tippe auf die Karte zum Vergleichen.';
$('#fc').after(ta);
const fc=$('#fc');['yes','no','mix','reset'].forEach(id=>{const b=$('#'+id);if(b)b.addEventListener('click',()=>{ta.value=''})});

setMode(LS.get('ixmode')==='1');
})();
