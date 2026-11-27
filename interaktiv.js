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
sec.innerHTML=`<p>Tippe deine Antwort ein und drück Enter oder „Prüfen“. Tiefgestellte Zahlen einfach normal schreiben (Al2O3).</p>
<div class="tr" id="t1"><h3>Formel-Trainer (Kreuzschema) <span class="score"></span></h3><div class="task"></div><input placeholder="Formel, z. B. Al2O3"><p><button class="chk">Prüfen</button> <button class="nx">Nächste</button> <button class="hp">Tipp</button></p><div class="res"></div></div>
<div class="tr" id="t2"><h3>Namens-Trainer <span class="score"></span></h3><div class="task"></div><input placeholder="Name, z. B. Kohlenstoffdioxid"><p><button class="chk">Prüfen</button> <button class="nx">Nächste</button> <button class="hp">Tipp</button></p><div class="res"></div></div>
<div class="tr" id="t3"><h3>Atombau-Trainer <span class="score"></span></h3><div class="task"></div><input placeholder="Protonen, Elektronen, Neutronen – z. B. 3 3 4"><p><button class="chk">Prüfen</button> <button class="nx">Nächste</button> <button class="hp">Tipp</button></p><div class="res"></div></div>
<div class="tr" id="t4"><h3>Nachweis-Trainer <span class="score"></span></h3><div class="task"></div><input placeholder="Name des Nachweises"><p><button class="chk">Prüfen</button> <button class="nx">Nächste</button> <button class="hp">Tipp</button></p><div class="res"></div></div>`;
const F=[["Aluminium (III) + Sauerstoff (II)","Al2O3","Al III, O II → über Kreuz"],["Kohlenstoff (IV) + Sauerstoff (II)","CO2","C2O4 kürzen!"],["Magnesium (II) + Chlor (I)","MgCl2","Mg II, Cl I"],["Stickstoff (III) + Wasserstoff (I)","NH3","N III, H I"],["Phosphor (III) + Chlor (I)","PCl3","P III, Cl I"],["Schwefel (II) + Sauerstoff (II)","SO","S2O2 kürzen"],["Bor (III) + Chlor (I)","BCl3","B III, Cl I"],["Aluminium (III) + Schwefel (II)","Al2S3","Al III, S II"],["Calcium (II) + Sauerstoff (II)","CaO","Ca2O2 kürzen"],["Kohlenstoff (IV) + Chlor (I)","CCl4","C IV, Cl I"],["Phosphor (III) + Sauerstoff (II)","P2O3","P III, O II"],["Silicium (IV) + Fluor (I)","SiF4","Si IV, F I"],["Kohlenstoff (IV) + Schwefel (II)","CS2","C2S4 kürzen"],["Kalium (I) + Sauerstoff (II)","K2O","K I, O II"]];
const N=[["N₂O₅","Distickstoffpentaoxid"],["CO₂","Kohlenstoffdioxid"],["CO","Kohlenstoffmonooxid"],["SiC","Siliciummonocarbid"],["H₂S","Diwasserstoffmonosulfid"],["NH₃","Stickstofftrihydrid"],["PCl₅","Phosphorpentachlorid"],["H₂O₂","Diwasserstoffdioxid"],["SO₃","Schwefeltrioxid"],["CCl₄","Kohlenstofftetrachlorid"],["I₂O₅","Diiodpentaoxid"],["HBr","Wasserstoffmonobromid"],["N₂O₄","Distickstofftetraoxid"],["CS₂","Kohlenstoffdisulfid"],["P₂O₃","Diphosphortrioxid"]];
const A=[["⁷₃Li",7,3],["¹⁴₇N",14,7],["¹⁹₉F",19,9],["²³₁₁Na",23,11],["²⁴₁₂Mg",24,12],["²⁷₁₃Al",27,13],["³¹₁₅P",31,15],["³²₁₆S",32,16],["³⁵₁₇Cl",35,17],["³⁹₁₉K",39,19],["⁴⁰₂₀Ca",40,20],["¹²₆C",12,6],["¹⁶₈O",16,8],["⁴₂He",4,2]];
const W=[["Sauerstoff",["glimmspanprobe","glimmspan"]],["Wasserstoff",["knallgasprobe","knallgas"]],["Kohlenstoffdioxid",["kalkwasserprobe","kalkwasser"]],["Wasser",["watesmopapier","watesmo","watesmoprobe"]]];
function trainer(id,list,show,check,hint){const box=$('#'+id),inp=box.querySelector('input'),res=box.querySelector('.res'),sc=box.querySelector('.score');let cur,ok=0,all=0,tried=false;
 function next(){cur=list[Math.floor(Math.random()*list.length)];box.querySelector('.task').innerHTML=show(cur);inp.value='';res.textContent='';res.className='res';tried=false;inp.focus({preventScroll:true})}
 function chk(){const [good,sol]=check(cur,inp.value);if(!tried){all++;if(good)ok++;tried=true}sc.textContent=ok+' / '+all+' richtig';res.className='res '+(good?'ok':'no');res.innerHTML=good?'✔ Richtig!':'✘ Nicht ganz. Lösung: '+sol}
 box.querySelector('.chk').onclick=chk;box.querySelector('.nx').onclick=next;box.querySelector('.hp').onclick=()=>{res.className='res';res.textContent='Tipp: '+hint(cur)};inp.onkeydown=e=>{if(e.key==='Enter')chk()};next()}
trainer('t1',F,c=>'Formel für: <b>'+c[0]+'</b>',(c,v)=>[v.replace(/\s/g,'').replace(/[₀-₉]/g,d=>'0123456789'['₀₁₂₃₄₅₆₇₈₉'.indexOf(d)])===c[1],c[1].replace(/(\d)/g,'<sub>$1</sub>')],c=>c[2]);
trainer('t2',N,c=>'Wie heißt <b>'+c[0]+'</b>?',(c,v)=>[norm(v)===norm(c[1]),c[1]],c=>'Erstes Element ohne „mono“, Zahlwörter mono, di, tri, tetra, penta …');
trainer('t3',A,c=>'Wie viele Protonen, Elektronen und Neutronen hat <b style="font-size:16pt">'+c[0]+'</b>?',(c,v)=>{const n=(v.match(/\d+/g)||[]).map(Number);const s=[c[2],c[2],c[1]-c[2]];return[n.length===3&&n.every((x,i)=>x===s[i]),s[0]+' p⁺, '+s[1]+' e⁻, '+s[2]+' n']},c=>'Neutronen = Massenzahl (oben) − Ordnungszahl (unten)');
trainer('t4',W,c=>'Mit welchem Nachweis zeigt man <b>'+c[0]+'</b>?',(c,v)=>[c[1].includes(norm(v)),c[1][0].replace(/^./,x=>x.toUpperCase())],c=>({Sauerstoff:'Holzspan…',Wasserstoff:'Es macht Plopp…',Kohlenstoffdioxid:'Wird trüb…',Wasser:'Spezialpapier…'})[c[0]]);

/* ---------- Karteikarten: erst selbst antworten ---------- */
const ta=document.createElement('textarea');ta.id='typeAns';ta.className='ixonly';ta.placeholder='Interaktiv: schreib deine Antwort hier rein, dann tippe auf die Karte zum Vergleichen.';
$('#fc').after(ta);
const fc=$('#fc');['yes','no','mix','reset'].forEach(id=>{const b=$('#'+id);if(b)b.addEventListener('click',()=>{ta.value=''})});

setMode(LS.get('ixmode')==='1');
})();
