// Oberfläche: Seitenspiegel, Doppelseite, Panel, Bedienung.
let st=load()||fresh(),sel=8,zoom=null,ov={grid:true,base:false},undo=[],INF=null,SC=1;

const $=id=>document.getElementById(id),strip=$('strip'),stage=$('stage'),view=$('view'),side=$('side');

function renderStat(){let a=0,pp=0;for(let n=1;n<=68;n++){a+=share(st.pages[n]);if(TP[st.pages[n].t].paid)pp++}const pc=a/68*100;
 $('stat').innerHTML=`<div><b>${fmt(a)}</b> von 68 Seiten Werbung · <b style="color:${pc>30?'var(--acc)':'inherit'}">${pc.toFixed(1).replace('.',',')} %</b> <span class="mu">· Ziel höchstens 30&nbsp;%, darin ${pp} Partnerporträts</span></div><div class="meter" title="Markierung: 30 %"><i style="width:${Math.min(100,pc).toFixed(1)}%"></i><b style="left:30%"></b></div>`}
function renderStrip(){const sl=strip.scrollLeft,sp0=PW*.2;
 strip.innerHTML=SPREADS.map(sp=>`<button class="sp${sp.includes(sel)?' on':''}" data-n="${sp[sp.length-1]}" aria-label="Seiten ${sp.map(lab).join(' und ')}"><span class="pp">${sp[0]===1?`<span class="spacer" style="width:${sp0}px"></span>`:''}${sp.map(n=>`<span class="pw" data-n="${n}">${pageHTML(n,.2,true)}<i style="background:${R[st.pages[n].r].c}"></i></span>`).join('')}${sp[0]===68?`<span class="spacer" style="width:${sp0}px"></span>`:''}</span><span class="nums">${sp[0]===1?'<span></span>':''}${sp.map(n=>`<span>${lab(n)}</span>`).join('')}${sp[0]===68?'<span></span>':''}</span></button>`).join('');
 strip.scrollLeft=sl;const on=strip.querySelector('.sp.on');if(on){const l=on.offsetLeft-strip.offsetLeft,r=l+on.offsetWidth;if(l<strip.scrollLeft||r>strip.scrollLeft+strip.clientWidth)strip.scrollLeft=l-strip.clientWidth/2+on.offsetWidth/2}}
function renderStage(){
 const narrow=stage.clientWidth<640,sp=spreadOf(sel),pages=narrow?[sel]:sp,wmm=narrow?PW:2*PW;
 const aw=stage.clientWidth-40,ah=Math.max(380,innerHeight-view.getBoundingClientRect().top+window.scrollY-28);
 const fit=Math.max(.5,Math.min(aw/wmm,ah/PH)),s=zoom||fit;
 const sp0=`<div class="spacer" style="width:${(PW*s).toFixed(1)}px"></div>`;
 view.innerHTML=`<div class="spread">${!narrow&&sp[0]===1?sp0:''}${pages.map(n=>pageHTML(n,s,false)).join('')}${!narrow&&sp[0]===68?sp0:''}</div>`;
 view.firstChild.style.boxShadow=(sp.length===1&&!narrow)?'none':'';
 if(sp.length===1&&!narrow)view.querySelector('.pg').style.boxShadow='0 1px 2px rgba(0,0,0,.14),0 14px 34px rgba(0,0,0,.2)';
 $('sLbl').textContent=(pages.length===1?'Seite ':'Seiten ')+pages.map(lab).join(' | ');
}
function tplBtns(list,p){return`<div class="tg2">${list.map(x=>`<button class="tb${x.id===p.t?' on':''}" data-t="${x.id}" aria-pressed="${x.id===p.t}">${pageHTML(sel,.42,true,Object.assign({},p,{t:x.id}))}<span>${x.n}${x.paid?' (Anzeige)':''}</span></button>`).join('')}</div>`}
function renderSide(){
 const p=st.pages[sel],tp=TP[p.t],sh=share(p);
 const spec=TPL.filter(x=>x.r.includes(p.r)&&!x.id.startsWith('x-')),gen=TPL.filter(x=>x.r.includes(p.r)&&x.id.startsWith('x-'));
 side.innerHTML=`<h2>Seite ${lab(sel)}</h2><p class="sub">${sel%2?'rechte':'linke'} Seite · ${tp.n} · ${sh>0?`Werbeanteil ${Math.round(sh*100)} %`:'rein redaktionell'}</p>
 <label class="f">Rubrik<select id="fR">${Object.keys(R).map(r=>`<option value="${r}"${r===p.r?' selected':''}>${R[r].n}</option>`).join('')}</select></label>
 <label class="f">Ort (erscheint in Dachzeile und Kolumnentitel)<select id="fO"><option value="">ohne Ortsangabe</option>${ORTE.map(o=>`<option${o===p.ort?' selected':''}>${o}</option>`).join('')}</select></label>
 <label class="f">Notiz: Thema, Kunde, Fotograf …<textarea id="fN" rows="2" placeholder="z. B. Interview Bäckerei, Fotos am 12.1.">${esc(p.note)}</textarea></label>
 <h3>Vorlagen für ${R[p.r].n}<small>${spec.length+gen.length}</small></h3>${spec.length?tplBtns(spec,p):''}${gen.length?`<h4>Allgemein, für alle Rubriken</h4>${tplBtns(gen,p)}`:''}
 <h3>Raster</h3><p class="sm">A4, 210 × 297 mm · Bund 24 mm (mit Zugabe für die Klebebindung) · außen 20 · oben 22 · unten 28 mm · 12 Spalten à ${fmt(CW)} mm, Steg 4 mm · Grundlinie 4,5 mm (Grundtext 9 pt auf 12,75 pt)</p>
 <h3>Orientierung im Heft</h3><p class="sm">Seitenzahl außen unten, mit Rubrik (rechts) oder Heftname (links) · Farbregister am Außenrand, auf der Inhaltsseite als Schlüssel · Ortsmarke in der Dachzeile · „Weiter mit …“ am Ende jeder Rubrik · Seitenzahlen auf dem Cover und im Editorial werden aus dem Plan übernommen.</p>
 <div class="row"><button class="btn" id="bCopy">Seitenplan kopieren</button><button class="btn" id="bReset">Plan zurücksetzen</button></div><p class="sm" id="cMsg" aria-live="polite"></p><textarea id="cOut" rows="6" readonly hidden></textarea>
 <p class="sm">Texte, Namen und Termine im Layout sind Platzhalter. Ihr Plan wird in diesem Browser gespeichert.</p>`;
}
function renderAll(){INF=info();renderStat();renderStrip();renderStage();renderSide();save()}
function select(n){sel=Math.max(1,Math.min(68,n));INF=INF||info();renderStrip();renderStage();renderSide()}
function change(fn){undo.push(JSON.stringify(st.pages));if(undo.length>60)undo.shift();fn();renderAll()}
function move(d){const i=SPREADS.findIndex(sp=>sp.includes(sel)),j=Math.max(0,Math.min(SPREADS.length-1,i+d)),sp=SPREADS[j];select(sp[sp.length-1])}

$('iName').value=st.name;$('iIssue').value=st.issue;
$('iName').addEventListener('input',e=>{st.name=e.target.value||'Hier bei uns';INF=info();renderStage();save()});
$('iIssue').addEventListener('input',e=>{st.issue=e.target.value;renderStage();save()});
$('tGrid').addEventListener('click',e=>{ov.grid=!ov.grid;e.currentTarget.setAttribute('aria-pressed',ov.grid);renderStage()});
$('tBase').addEventListener('click',e=>{ov.base=!ov.base;e.currentTarget.setAttribute('aria-pressed',ov.base);renderStage()});
const doUndo=()=>{if(!undo.length)return;st.pages=JSON.parse(undo.pop());renderAll()};
$('tUndo').addEventListener('click',doUndo);
$('bPrev').addEventListener('click',()=>move(-1));$('bNext').addEventListener('click',()=>move(1));
const fitS=()=>{const sp=spreadOf(sel),narrow=stage.clientWidth<640;return Math.min((stage.clientWidth-40)/(narrow?PW:2*PW),Math.max(380,innerHeight-120)/PH)};
$('zIn').addEventListener('click',()=>{zoom=Math.min(6,(zoom||fitS())*1.25);renderStage()});
$('zOut').addEventListener('click',()=>{zoom=Math.max(.5,(zoom||fitS())/1.25);renderStage()});
$('zFit').addEventListener('click',()=>{zoom=null;renderStage()});
strip.addEventListener('click',e=>{const t=e.target.closest('.pw')||e.target.closest('.sp');if(t)select(+t.dataset.n)});
view.addEventListener('click',e=>{const t=e.target.closest('.pg');if(t&&+t.dataset.n!==sel)select(+t.dataset.n)});
side.addEventListener('change',e=>{const p=st.pages[sel];
 if(e.target.id==='fR')change(()=>{p.r=e.target.value;if(!TP[p.t].r.includes(p.r))p.t=(SEQ[p.r]||[TPL.find(x=>x.r.includes(p.r)).id])[0];if(!p.ort&&DORT[p.r])p.ort=DORT[p.r]});
 if(e.target.id==='fO')change(()=>{p.ort=e.target.value})});
side.addEventListener('input',e=>{if(e.target.id==='fN'){st.pages[sel].note=e.target.value;renderStage();save()}});
side.addEventListener('focusout',e=>{if(e.target.id==='fN')renderStrip()});
side.addEventListener('click',e=>{const tb=e.target.closest('.tb');if(tb){change(()=>{st.pages[sel].t=tb.dataset.t});return}
 if(e.target.id==='bReset'){change(()=>{st.pages=fresh().pages});$('cMsg').textContent='Plan zurückgesetzt. Mit „Rückgängig“ holen Sie Ihren Stand zurück.';return}
 if(e.target.id==='bCopy'){const txt=['Seite\tRubrik\tVorlage\tOrt\tWerbeanteil\tNotiz'].concat(st.pages.slice(1).map((p,i)=>`${lab(i+1)}\t${R[p.r].n}\t${TP[p.t].n}\t${p.ort}\t${Math.round(share(p)*100)} %\t${p.note.replace(/\s+/g,' ')}`)).join('\n');
  const done=()=>{$('cMsg').textContent='Seitenplan kopiert – als Tabelle einfügbar, z. B. in Excel.'};
  try{navigator.clipboard.writeText(txt).then(done,()=>{const o=$('cOut');o.hidden=false;o.value=txt;o.select();$('cMsg').textContent='Bitte den markierten Text kopieren.'})}catch(er){const o=$('cOut');o.hidden=false;o.value=txt;o.select()}}});
document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
 if(e.key==='ArrowRight'){move(1);e.preventDefault()}if(e.key==='ArrowLeft'){move(-1);e.preventDefault()}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){doUndo();e.preventDefault()}});
const ro=new ResizeObserver(()=>{if(!zoom)renderStage()});ro.observe(stage);
renderAll();
if(document.fonts)document.fonts.ready.then(()=>renderStage());
