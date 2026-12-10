/* No New Threads storefront.
   Products live in products.json, shop details in settings.json.
   You should not need to edit this file to run the shop. */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'$'+Number(n||0).toFixed(Number(n)%1?2:0);
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const RACKS={all:'All racks',tops:'Tops',bottoms:'Bottoms',outer:'Outerwear',acc:'Accessories',sold:'Sold out'};
let lastAdd=null,toastT=0,P=[],LB=[],S={},bag=store.get('nnt-bag',[]),cat='all',view='shop',me=store.get('nnt-sn','Guest');
const byId=id=>P.find(p=>p.id===id);
const pr=p=>p.price==null||p.price===''?'See eBay':money(p.price);
const ebayStore=()=>S.ebay?'https://www.ebay.com/usr/'+encodeURIComponent(S.ebay.replace(/^@/,'')):'';
const buyURL=p=>p.buyLink||p.ebayLink||ebayStore();
const buyLabel=p=>p.buyLink?'Buy now':'Buy on eBay';
const live=()=>P.filter(p=>!p.sold);

/* ---------- drawings for pieces without photos ---------- */
const SH={
 tee:'M38 22L50 16Q60 25 70 16L82 22L100 38L88 50L82 45V102H38V45L32 50L20 38Z',
 shirt:'M38 22L50 16L60 30L70 16L82 22L100 38L88 50L82 45V102H38V45L32 50L20 38Z',
 jacket:'M38 20L50 14Q60 21 70 14L82 20L100 40L106 96L93 98L84 54V102H36V54L27 98L14 96L20 40Z',
 vest:'M38 20L50 14Q60 22 70 14L82 20L88 102H32Z',
 jeans:'M36 14H84L92 106H68L60 46L52 106H28Z',
 skirt:'M36 30H84L96 92H24Z',
 cami:'M44 36Q60 46 76 36L84 98H36Z'
};
function art(p){
 const d=p.drawing||{},t=d.type||'tee',c=esc(d.color||'#ff4fb5'),a=esc(d.accent||'#3ad0ff'),s=SH[t],o='stroke="#111" stroke-width="2" stroke-linejoin="round"';
 let x='';
 if(s){
  x+=`<ellipse cx="60" cy="108" rx="34" ry="5" fill="#000" opacity=".12"/><path d="${s}" fill="${c}" ${o}/>`;
  if(t==='jacket')x+=`<path d="M20 40L36 54V102M100 40L84 54" fill="none" stroke="${a}" stroke-width="7" opacity=".9"/><path d="M38 60H82" stroke="${a}" stroke-width="9"/><path d="M60 20V102" stroke="#111" stroke-width="1.5" stroke-dasharray="3 2"/>`;
  if(t==='vest')x+=[40,54,68,82,96].map(y=>`<path d="M${36-y/30} ${y}H${84+y/30}" stroke="${a}" stroke-width="2"/>`).join('')+`<path d="M60 20V102" stroke="#111" stroke-width="1.5"/>`;
  if(t==='jeans')x+=`<path d="M36 22H84M60 22V46M44 28q6 6 12 0M66 28q6 6 12 0" fill="none" stroke="${a}" stroke-width="2"/><rect x="72" y="60" width="10" height="22" fill="none" stroke="${a}" stroke-width="2"/>`;
  if(t==='skirt')x+=`<path d="M36 38H84M60 38V92" stroke="${a}" stroke-width="2"/><rect x="34" y="52" width="18" height="16" fill="none" stroke="${a}" stroke-width="2"/><rect x="68" y="52" width="18" height="16" fill="none" stroke="${a}" stroke-width="2"/>`;
  if(t==='cami')x+=`<path d="M46 37L48 18M74 37L72 18" stroke="#111" stroke-width="2"/><path d="M60 62c-10-12-20-2-12 6 4 4 12-2 12-6zm0 0c10-12 20-2 12 6-4 4-12-2-12-6zm0 0c-6 6-8 16-2 16M60 62c6 6 8 16 2 16" fill="${a}" stroke="#111" stroke-width="1.5"/>`;
  if(t==='shirt')x+=`<path d="M38 102V80c6-8 8 6 12-6 3 10 6-4 10 6 4-10 7 4 10-6 3 12 8-2 12 6v22" fill="${a}" stroke="#111" stroke-width="1.5"/><path d="M60 30V102" stroke="#555" stroke-width="1.5"/>`;
  if(t==='tee')x+=d.graphic?`<circle cx="60" cy="58" r="14" fill="none" stroke="${a}" stroke-width="4"/><path d="M48 82h24M52 88h16" stroke="${a}" stroke-width="3"/>`:`<path d="M50 16Q60 25 70 16M20 38L32 50M100 38L88 50" fill="none" stroke="${a}" stroke-width="5"/><path d="M54 52l6-6 6 6-6 8z" fill="${a}"/>`;
  x+=`<path d="${s}" fill="url(#sheen)"/>`;
 }else if(t==='shades'){
  x+=`<path d="M14 50Q60 34 106 50L100 70Q84 82 66 68L60 62L54 68Q36 82 20 70Z" fill="${c}" ${o}/><path d="M14 50L8 46M106 50L112 46" stroke="#111" stroke-width="3"/><path d="M24 54Q40 48 52 56" stroke="#fff" stroke-width="4" opacity=".7" fill="none"/>`;
 }else if(t==='clips'){
  x+=[[38,44,c],[80,40,a],[48,80,a],[86,82,c]].map(([X,Y,f])=>`<g transform="translate(${X} ${Y})"><path d="M0 0c-14-14-24 0-14 8C-6 14 0 6 0 0zm0 0c14-14 24 0 14 8C6 14 0 6 0 0zm0 0c-10 6-12 14-4 14M0 0c10 6 12 14 4 14" fill="${f}" stroke="#111" stroke-width="1.6"/><path d="M0-6V16" stroke="#111" stroke-width="2.5"/></g>`).join('');
 }else if(t==='hat'){
  x+=`<ellipse cx="60" cy="98" rx="36" ry="5" fill="#000" opacity=".12"/><path d="M16 82Q60 66 104 82L96 92Q60 82 24 92Z" fill="${a}" ${o}/><path d="M34 80Q30 40 60 38Q90 40 86 80Q60 72 34 80Z" fill="${c}" ${o}/><path d="M36 70Q60 62 84 70" stroke="${a}" stroke-width="2" fill="none" stroke-dasharray="3 2"/>`;
 }
 return `<svg viewBox="0 0 120 120" role="img" aria-label="${esc(p.name)}">${x}</svg>`;
}
const pic=(p,i=0)=>p.photos&&p.photos[i]?`<img src="${esc(p.photos[i])}" alt="${esc(p.name)}${i?' photo '+(i+1):''}" loading="lazy">`:art(p);

/* ---------- pages ---------- */
const spark=(l,t,d,s)=>`<svg class="spark" style="left:${l}%;top:${t}%;animation-delay:${d}s;width:${s}px;height:${s}px" aria-hidden="true"><use href="#sp"/></svg>`;
function card(p){
 const inBag=bag.includes(p.id);
 return `<article class="card"><button class="ph sunk" data-item="${esc(p.id)}" aria-label="View ${esc(p.name)}">${pic(p)}${p.era?`<span class="yr">${esc(p.era)}</span>`:''}${p.sold?'<span class="so">Sold out</span>':''}</button><h3><button data-item="${esc(p.id)}">${esc(p.name)}</button></h3><div class="meta"><span>Size ${esc(p.size)}</span><b>${pr(p)}</b></div><button class="btn" data-add="${esc(p.id)}" ${p.sold||inBag?'disabled':''}>${p.sold?'Gone forever':inBag?'In your bag ✓':'Add to bag'}</button></article>`;
}
function contacts(){
 const l=[];
 if(S.ebay)l.push(`eBay <a href="${esc(ebayStore())}" rel="noopener">${esc(S.ebay.replace(/^@/,''))}</a>`);
 if(S.instagram)l.push(`Instagram <a href="https://instagram.com/${esc(S.instagram.replace(/^@/,''))}" rel="noopener">@${esc(S.instagram.replace(/^@/,''))}</a>`);
 if(S.tiktok)l.push(`TikTok <a href="https://www.tiktok.com/@${esc(S.tiktok.replace(/^@/,''))}" rel="noopener">@${esc(S.tiktok.replace(/^@/,''))}</a>`);
 if(S.email)l.push(`email <a href="mailto:${esc(S.email)}">${esc(S.email)}</a>`);
 return l.join(' · ');
}
function foot(){
 const n=store.get('nnt-visits',1);
 return `<footer class="foot"><div class="ctr" aria-label="Your visit count">${String(n).padStart(7,'0')}</div><small>This is your visit No. ${n} · Best viewed at 800×600</small>${contacts()?`<small>${contacts()}</small>`:''}<div class="ring"><a href="#lookbook">« prev</a><span>Vintage Webring</span><a href="#about">next »</a></div><small>© ${new Date().getFullYear()} No New Threads${S.sampleMode?' · Products, prices and hours shown are samples while the shop is being set up.':''}</small></footer>`;
}
const V={
 shop(){
  const list=cat==='all'?live().concat(P.filter(p=>p.sold)):cat==='sold'?P.filter(p=>p.sold):P.filter(p=>p.rack===cat);
  const hero=live().find(p=>p.photos&&p.photos.length)||live()[0]||P[0];
  return `<header class="hero"><div><h1>No New Threads</h1><p>Vintage 90s and Y2K clothing, hand-picked and one of each. When it's gone, it's gone.</p><div class="cta"><button class="btn" data-cat="all" data-jump><b>Shop the racks</b></button><button class="btn" data-open="w-sign">Sign On for drops</button></div></div><div class="pic">${hero?pic(hero):''}</div>${spark(8,12,0,22)}${spark(46,70,.8,16)}${spark(88,10,1.4,26)}${spark(62,18,.4,14)}</header>
  ${(S.marquee||[]).length?`<div class="mq" aria-label="Announcements"><div>★ ${(S.marquee||[]).map(esc).join(' ★ ')} ★</div></div>`:''}
  <section class="sec" id="racks"><h2>The racks</h2><p class="lede">${list.length} piece${list.length===1?'':'s'} in ${RACKS[cat].toLowerCase()}. Tap a piece for photos and measurements.</p>
  <div class="tabs" role="tablist">${Object.keys(RACKS).map(k=>`<button role="tab" data-cat="${k}" class="${k===cat?'on':''}" aria-selected="${k===cat}">${RACKS[k]}</button>`).join('')}</div>
  <div class="grid">${list.map(card).join('')||`<p>Nothing on this rack right now. Next drop: ${esc(S.nextDrop||'soon')}.</p>`}</div></section>${foot()}`;
 },
 lookbook(){
  const L=LB.map(l=>({t:l.title,ps:(l.items||[]).map(byId).filter(Boolean)})).filter(l=>l.ps.length);
  return `<section class="sec"><h2>Lookbook</h2><p class="lede">Fits put together from what's on the racks. Tap a piece to see it.</p><div class="looks">${L.map(l=>`<article class="look raise"><div class="stage sunk">${l.ps.slice(0,2).map(p=>`<button class="ph" style="all:unset;cursor:pointer" data-item="${esc(p.id)}">${pic(p)}</button>`).join('')}</div><p><b>${esc(l.t)}</b><br>${l.ps.map(p=>`<a href="#item-${esc(p.id)}">${esc(p.name)}</a> ${p.sold?'(sold)':pr(p)}`).join(' + ')}</p></article>`).join('')||'<p>New fits coming soon.</p>'}</div></section>${foot()}`;
 },
 about(){
  return `<section class="sec"><h2>About the shop</h2><p class="lede">No New Threads is a vintage store for the decade between dial-up and flip phones. We dig through estate sales, bins and basements for track jackets, baggy denim, baby tees and the accessories your older cousin wore to the mall.</p>
  <div class="cols"><div class="box raise"><h3>Why "no new"?</h3><p>Every piece already exists. Buying it keeps it out of a landfill and keeps one more new thing from being made.</p></div><div class="box raise"><h3>How we grade</h3><p>Each listing notes flaws, fading and fixes. If it has been mended, we say where. Measurements are taken flat.</p></div><div class="box raise"><h3>Sell to us</h3><p>Got a closet full of 1994 to 2004? Send photos${contacts()?': '+contacts():' through the Messenger'} and we will make an offer.</p></div></div></section>${foot()}`;
 },
 visit(){
  const H=S.hours||[];
  return `<section class="sec"><h2>Shipping &amp; FAQ</h2><div class="cols"><div>${H.length?`<table><tr><th colspan="2">${esc(S.location||'Hours')}</th></tr>${H.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table>`:`<p><b>${esc(S.location||'Online shop')}</b></p>`}${contacts()?`<p class="note">Questions? ${contacts()}</p>`:''}</div>
  <dl><dt>How do sizes run?</dt><dd>Vintage tags run small. Every piece lists flat measurements, so compare them with something you own that fits.</dd><dt>Shipping</dt><dd>${esc(S.shipping)}</dd><dt>Buying more than one piece?</dt><dd>Each piece checks out on its own. Message us before paying and we will send one invoice with one shipping charge.</dd><dt>Returns</dt><dd>${esc(S.returns)}</dd><dt>Drops</dt><dd>New pieces ${esc(S.nextDrop||'every week')}. Sign On to hear first.</dd></dl></div></section>${foot()}`;
 }
};
function render(keep){
 const pg=$('#page'),y=pg.scrollTop;pg.innerHTML=V[view]();pg.scrollTop=keep?y:0;
 $('#url').textContent='https://nonewthreads.shop/'+(view==='shop'?(cat==='all'?'':'#'+cat):'#'+view);
 $('#stat').textContent='Done';
}
function route(){
 let h=decodeURIComponent(location.hash.slice(1));
 if(h.startsWith('item-')&&byId(h.slice(5))){if(!V[view])view='shop';if(!$('#page .sec'))render();openItem(h.slice(5));return}
 if(RACKS[h]&&h!=='all'){cat=h;h='shop'}
 view=V[h]?h:'shop';render();
}
function go(v){if(location.hash==='#'+v)route();else location.hash=v}

/* ---------- item properties ---------- */
let cur=null;
function openItem(id){
 const p=byId(id);if(!p)return;cur=id;
 const ph=(p.photos&&p.photos.length?p.photos:[null]),M=Object.entries(p.measurements||{}),inBag=bag.includes(p.id);
 $('#itemt').textContent=p.name+' Properties';
 $('#props').innerHTML=`<div class="gal sunk" id="gal" tabindex="0" aria-label="Photos">${ph.map((_,i)=>`<div>${pic(p,i)}</div>`).join('')}</div>
 ${ph.length>1?`<div class="galnav"><button class="btn" data-gal="-1">◀ Prev</button><small>${ph.length} photos</small><button class="btn" data-gal="1">Next ▶</button></div>`:''}
 <div><h2>${esc(p.name)}</h2></div>
 <dl class="kv"><dt>Price</dt><dd>${pr(p)}</dd><dt>Tag size</dt><dd>${esc(p.size)}</dd>${p.era?`<dt>Era</dt><dd>${esc(p.era)}</dd>`:''}<dt>Status</dt><dd>${p.sold?'Sold':'Available, one of one'}</dd></dl>
 ${M.length?`<fieldset><legend>Measurements, taken flat</legend><dl class="kv">${M.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></fieldset>`:''}
 ${p.condition?`<fieldset><legend>Condition</legend><p>${esc(p.condition)}</p></fieldset>`:''}
 ${p.details?`<fieldset><legend>Details</legend><p>${esc(p.details)}</p></fieldset>`:''}
 <div class="acts2"><button class="btn" id="share">Copy link</button>${p.sold?'<button class="btn" disabled>Sold out</button>':`<button class="btn" data-add="${esc(p.id)}" ${inBag?'disabled':''}>${inBag?'In your bag ✓':'Add to bag'}</button>${buyURL(p)?`<a class="btn" href="${esc(buyURL(p))}" rel="noopener"><b>${buyLabel(p)}</b></a>`:''}`}</div>`;
 openW('w-item');$('#props').scrollTop=0;
}
function closeItem(){if(location.hash.startsWith('#item-'))history.replaceState(null,'',location.pathname+location.search+(view==='shop'?'':'#'+view))}

/* ---------- bag & checkout ---------- */
function bagItems(){bag=bag.filter(id=>byId(id));return bag.map(byId)}
function bagUI(){
 const items=bagItems(),ok=items.filter(p=>!p.sold);
 $('#bagl').innerHTML=items.length?`<ul>${items.map(p=>`<li><span>${esc(p.name)}<br><small>Size ${esc(p.size)}${p.sold?' · <span class="err">sold to someone else</span>':''}</small></span><b>${pr(p)}</b>${!p.sold&&buyURL(p)&&items.length>1?`<a class="btn" href="${esc(buyURL(p))}" rel="noopener">${p.buyLink?'Pay':'eBay'}</a>`:''}<button class="btn x" data-rm="${esc(p.id)}" aria-label="Remove ${esc(p.name)}">×</button></li>`).join('')}</ul>`:'<p style="margin:10px;color:#555">Your bag is empty. Go dig through the racks.</p>';
 {const priced=ok.filter(p=>p.price!=null&&p.price!==''),nP=ok.length-priced.length;$('#sub').textContent=!ok.length?money(0):!priced.length?'See eBay':money(priced.reduce((s,p)=>s+Number(p.price),0))+(nP?` + ${nP} on eBay`:'')}
 $$('.bagn').forEach(e=>e.textContent=bag.length);
 $('#checkout').disabled=!ok.length;$('#clear').disabled=!items.length;
 $('#undo2').hidden=!(lastAdd&&bag.includes(lastAdd));
 $('#baghint').innerHTML=ok.length>1?`<p class="hint">Each piece is one of one, so each checks out on its own. Want one invoice and one shipping charge? ${contacts()?'Message us your bag: '+contacts():'Send us your bag in the Messenger.'} <button class="btn" id="copybag" style="margin-top:6px">Copy my bag list</button></p>`:'';
 store.set('nnt-bag',bag);
}
function checkout(){
 const ok=bagItems().filter(p=>!p.sold);if(!ok.length)return;
 if(ok.length===1&&buyURL(ok[0])){location.href=buyURL(ok[0]);return}
 const linked=ok.filter(buyURL);
 if(!linked.length)return dialog('Check out',`<p style="margin:0">Online checkout isn't switched on yet.${contacts()?' To buy now, message us: '+contacts():''}</p>`);
 dialog('Check out',`<p style="margin:0 0 8px">Each piece has its own checkout. Pay for each one:</p>${ok.map(p=>`<p style="margin:0 0 6px">${buyURL(p)?`<a class="btn" href="${esc(buyURL(p))}" rel="noopener">${p.buyLink?'Pay '+pr(p):'Buy on eBay'}</a>`:'<i>message us</i>'} ${esc(p.name)}</p>`).join('')}${contacts()?`<p class="note">Or message us for one combined invoice: ${contacts()}</p>`:''}`);
}
function dialog(t,html){$('#dlgt').textContent=t;$('#dlgm').innerHTML=html;$('#dlg').classList.add('on');$('#dlg .acts .btn').focus()}
async function copy(txt,btn){try{await navigator.clipboard.writeText(txt);btn.textContent='Copied ✓'}catch(e){btn.textContent='Copy failed';dialog('Copy',`<p style="margin:0;white-space:pre-wrap">${esc(txt)}</p>`)}}

/* ---------- buddy list ---------- */
function buddies(){
 const n=k=>P.filter(p=>p.rack===k&&!p.sold).length,K=['tops','bottoms','outer','acc'];
 const g=(t,rows)=>`<div class="grp">▾ ${t}</div>`+rows.join('');
 $('#blist').innerHTML=g(`Racks (${K.filter(n).length}/4)`,K.map(k=>`<button class="bud ${n(k)?'':'off'}" data-cat="${k}" data-jump><i></i>${RACKS[k]}<em>${n(k)}</em></button>`))+
  g('Staff (1/1)',[`<button class="bud" data-open="w-im"><i></i>Thrift_Clerk99</button>`])+
  g('Fun (2)',[`<button class="bud" data-open="w-amp"><i></i>Snapster</button>`,`<button class="bud" data-open="w-mines"><i></i><span class="mname">Thrift Sweeper</span></button>`])+
  g(`Offline (${P.filter(p=>p.sold).length})`,[`<button class="bud off" data-cat="sold" data-jump><i></i>Sold out<em>${P.filter(p=>p.sold).length}</em></button>`]);
}

/* ---------- windows ---------- */
let zt=10;const W=$$('.win[data-title]'),narrow=()=>innerWidth<=900;
function focusW(w){W.forEach(x=>x.classList.toggle('top',x===w));if(w)w.style.zIndex=++zt;tasks()}
function openW(id){const w=$('#'+id);w.classList.remove('hidden','min');focusW(w);if(id==='w-im'){greet();if(!narrow())setTimeout(()=>$('#msg').focus(),50)}if(id==='w-mines'&&!board.length)newGame()}
function hideW(w,how){w.classList.add(how);w.classList.remove('top');if(w.id==='w-item')closeItem();if(w.id==='w-amp'&&how==='hidden')stopAmp();const nx=W.filter(x=>!x.classList.contains('hidden')&&!x.classList.contains('min')).sort((a,b)=>(+b.style.zIndex||0)-(+a.style.zIndex||0))[0];if(nx&&(how==='hidden'||!narrow()))focusW(nx);else tasks()}
function tasks(){$('#tasks').innerHTML=W.filter(w=>!w.classList.contains('hidden')).map(w=>`<button class="btn ${w.classList.contains('top')&&!w.classList.contains('min')?'on':''}" data-task="${w.id}" aria-label="${esc(w.dataset.title)}">${w.querySelector('.tb svg').outerHTML}<span>${esc(w.id==='w-item'?$('#itemt').textContent:w.dataset.title)}</span></button>`).join('')}
W.forEach(w=>{
 w.addEventListener('pointerdown',()=>{if(!w.classList.contains('top'))focusW(w)});
 const bar=w.querySelector('.tb');
 bar.addEventListener('pointerdown',e=>{
  if(narrow()||e.target.closest('button'))return;
  const z=parseFloat(getComputedStyle(document.documentElement).zoom)||1,r=w.getBoundingClientRect(),d=$('#desk').getBoundingClientRect(),ox=e.clientX-r.left,oy=e.clientY-r.top;
  bar.setPointerCapture(e.pointerId);
  const mv=ev=>{const x=Math.max(80-r.width,Math.min(d.width-80,ev.clientX-d.left-ox)),y=Math.max(0,Math.min(d.height-30,ev.clientY-d.top-oy));Object.assign(w.style,{left:x/z+'px',top:y/z+'px',right:'auto',bottom:'auto'})};
  const up=()=>{bar.removeEventListener('pointermove',mv);bar.removeEventListener('pointerup',up)};
  bar.addEventListener('pointermove',mv);bar.addEventListener('pointerup',up);
 });
});

/* ---------- sound ---------- */
let ac,master,ana,muted=store.get('nnt-mute',false);
function actx(){if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();ana=ac.createAnalyser();ana.fftSize=64;master.connect(ana);ana.connect(ac.destination);setVol()}if(ac.state==='suspended')ac.resume();return ac}
function setVol(){if(master)master.gain.value=muted?0:$('#avol').value/100}
function tone(f,t,d,type='triangle',v=.06,dest){const a=actx(),o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(dest||master);o.start(t);o.stop(t+d+.05)}
function beep(seq){if(muted)return;try{const t=actx().currentTime;seq.forEach(([f,o,d])=>tone(f,t+o,d,'triangle',.08))}catch(e){}}
const ding=()=>beep([[880,0,.12],[1320,.1,.18]]);
function vol(){$('#vol').innerHTML=`<path d="M2 6h3l4-3v10L5 10H2z" fill="#ffe14d" stroke="#000"/>`+(muted?'<path d="M11 5l4 6M15 5l-4 6" stroke="#d00" stroke-width="1.6"/>':'<path d="M11 5q2 3 0 6M13 3q4 5 0 10" fill="none" stroke="#000"/>');$('#mute').setAttribute('aria-label',muted?'Sound off':'Sound on');setVol()}

/* ---------- Snapster player: your tracks first, then chiptunes made live in the browser ---------- */
const TR=[
 {n:'Midnight on Replay',src:'music/midnight-on-replay.mp3',len:213},
 {n:'Hail to the Nobody',src:'music/hail-to-the-nobody.mp3',len:194},
 {n:'Broken Angie',src:'music/broken-angie.mp3',len:303},
 {n:'Bach on the Rocks',src:'music/bach-on-the-rocks.mp3',len:204},
 {n:'Louder Now',src:'music/louder-now.mp3',len:127},
 {n:'Dial-Up Dreams (chiptune)',bpm:116,w:'square',bass:[36,0,48,0,36,0,48,0,41,0,53,0,43,0,55,0],lead:[72,0,76,79,0,76,72,0,77,0,81,0,79,0,74,0]},
 {n:'Mall Rat Groove (chiptune)',bpm:98,w:'triangle',bass:[33,0,0,45,0,33,0,0,38,0,0,50,0,40,0,0],lead:[69,0,72,0,76,0,74,72,0,67,0,71,74,0,72,0]},
 {n:'Butterfly Clip (chiptune)',bpm:132,w:'sawtooth',bass:[40,40,0,40,47,0,40,0,45,45,0,45,44,0,42,0],lead:[76,80,83,88,83,80,76,0,81,85,88,93,88,85,81,0]}
];
let ti=0,playing=false,step=0,nextT=0,timer=0,t0=0,noise,aud=null,srcNode=null;
const hz=m=>440*2**((m-69)/12),mmss=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function hit(t,v,d,f,type){const a=actx();if(!noise){noise=a.createBuffer(1,a.sampleRate*.3,a.sampleRate);const c=noise.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}const s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();s.buffer=noise;fl.type=type;fl.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl).connect(g).connect(master);s.start(t);s.stop(t+d+.02)}
function kick(t){const a=actx(),o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(40,t+.12);g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.0001,t+.2);o.connect(g).connect(master);o.start(t);o.stop(t+.25)}
function sched(){const a=actx(),T=TR[ti],dt=60/T.bpm/4;while(nextT<a.currentTime+.15){const s=step%16;if(s%4===0)kick(nextT);if(s%2)hit(nextT,.08,.04,7000,'highpass');if(s%8===4)hit(nextT,.22,.12,1600,'bandpass');if(T.bass[s])tone(hz(T.bass[s]),nextT,dt*.9,'square',.09);const L=T.lead[s];if(L&&(step%32<16||s%2===0))tone(hz(L),nextT,dt*1.4,T.w,.045);nextT+=dt;step++}}
function audio(){
 if(!aud){aud=new Audio();aud.preload='none';aud.addEventListener('ended',()=>skip(1,true));aud.addEventListener('error',()=>{if(TR[ti].src&&playing){stopAmp();$('#trk').textContent='Track could not load'}});aud.addEventListener('waiting',()=>{if(playing)$('#atime').textContent='…'})}
 if(!srcNode){try{srcNode=actx().createMediaElementSource(aud);srcNode.connect(master)}catch(e){}}
 return aud;
}
function ampBtn(){$('#aplay').textContent=playing?'❚❚':'▶';$('#aplay').setAttribute('aria-label',playing?'Pause':'Play')}
function playAmp(){try{if(playing)return;const T=TR[ti],a=actx();playing=true;
 if(T.src){const el=audio(),u=new URL(T.src,location.href).href;if(el.src!==u)el.src=T.src;el.play().catch(()=>{playing=false;ampBtn()})}
 else{step=0;nextT=a.currentTime+.05;t0=a.currentTime;timer=setInterval(sched,25)}
 ampBtn();drawViz()}catch(e){playing=false;ampBtn()}}
function pauseAmp(){playing=false;clearInterval(timer);if(aud)aud.pause();ampBtn()}
function stopAmp(){pauseAmp();if(aud&&aud.src){try{aud.currentTime=0}catch(e){}}$('#atime').textContent='0:00';$('#aseek').value=0}
function skip(dir,auto){const was=playing||auto;stopAmp();ti=(ti+dir+TR.length)%TR.length;ampUI();if(was)playAmp()}
function ampUI(){const T=TR[ti];$('#trk').textContent=(ti+1)+'. '+T.n;$('#aseek').disabled=!T.src;$('#alist').innerHTML=TR.map((t,i)=>`<li class="${i===ti?'on':''}" data-trk="${i}" tabindex="0"><span>${i+1}. ${esc(t.n)}</span><span>${t.len?mmss(t.len):'∞'}</span></li>`).join('')}
function drawViz(){const c=$('#viz'),x=c.getContext('2d'),W2=c.width,H=c.height;x.fillStyle='#000';x.fillRect(0,0,W2,H);if(ana){const d=new Uint8Array(ana.frequencyBinCount);ana.getByteFrequencyData(d);const n=20,bw=W2/n;for(let i=0;i<n;i++){const v=playing?d[i+1]/255:0,h=Math.max(2,v*H);for(let y=H-h;y<H;y+=4){x.fillStyle=y<H*.3?'#ff2020':y<H*.55?'#ffe14d':'#39ff14';x.fillRect(i*bw+1,y,bw-3,3)}}}if(playing){const T=TR[ti];if(T.src&&aud){if(!aud.paused||aud.currentTime){$('#atime').textContent=mmss(aud.currentTime);if(aud.duration&&document.activeElement!==$('#aseek'))$('#aseek').value=Math.round(aud.currentTime/aud.duration*1000)}}else $('#atime').textContent=mmss(actx().currentTime-t0);requestAnimationFrame(drawViz)}}

/* ---------- Thrift Sweeper ---------- */
const N=9,MN=10;let board=[],mstate='new',flagMode=false,mt=0,mtimer=0;
const nb=i=>{const r=Math.floor(i/N),c=i%N,o=[];for(let dr=-1;dr<2;dr++)for(let dc=-1;dc<2;dc++){const R=r+dr,C=c+dc;if((dr||dc)&&R>=0&&R<N&&C>=0&&C<N)o.push(R*N+C)}return o};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const prize=()=>!!S.discountCode,TRIES=()=>Math.max(1,parseInt(S.sweeperTriesPerDay)||2);
function sday(){const r=store.get('nnt-sweep',null);return r&&r.d===today()?r:{d:today(),n:0,w:0}}
function triesLeft(){return prize()?Math.max(0,TRIES()-sday().n):Infinity}
function promo(){const el=$('#mpromo');if(!el)return;const tt=prize()&&S.sweeperTitle?S.sweeperTitle:'Thrift Sweeper',mw=$('#w-mines');$$('.mname').forEach(n=>n.textContent=tt);if(mw.dataset.title!==tt){mw.dataset.title=tt;$('#mtitle').textContent=tt;mw.setAttribute('aria-label',tt+' game');tasks()}el.hidden=!prize();if(!prize())return;const L=triesLeft(),T=TRIES();
 el.innerHTML=`<b>Win = ${esc(S.discountText||'a discount')}!</b><span class="hearts" aria-label="${L} of ${T} tries left today">${'♥'.repeat(L)}${'♡'.repeat(Math.max(0,T-L))} <span style="color:#000">${L?L+(L>1?' tries':' try')+' left today':'back tomorrow'}</span></span>`}
function codeBox(){return `<p class="lcd" style="justify-content:center;margin:10px 0">${esc(S.discountCode)}</p><p style="text-align:center;margin:0 0 6px"><button class="btn" id="copycode">Copy code</button></p>`}
function outOfTries(){const w=sday().w;dialog('Thrift Sweeper',w?`<p style="margin:0">You already won today! Your code for ${esc(S.discountText||'a discount')}:</p>${codeBox()}<p class="note">Enter it at checkout.</p>`:`<p style="margin:0">You're out of tries for today. Come back tomorrow for ${TRIES()} more chances at ${esc(S.discountText||'a discount')}!</p>`)}
function newGame(){board=Array.from({length:N*N},()=>({m:0,o:0,f:0,n:0}));mstate='new';clearInterval(mtimer);mt=0;$('#face').textContent='☺';drawBoard();promo()}
function plant(safe){const ban=new Set([safe,...nb(safe)]);let k=0;while(k<MN){const i=Math.floor(Math.random()*N*N);if(!ban.has(i)&&!board[i].m){board[i].m=1;k++}}board.forEach((c,i)=>c.n=nb(i).filter(j=>board[j].m).length)}
function reveal(i){const st=[i];while(st.length){const j=st.pop(),c=board[j];if(c.o||c.f)continue;c.o=1;if(!c.n&&!c.m)st.push(...nb(j))}}
function clickCell(i,flag){
 if(mstate==='won'||mstate==='lost')return;const c=board[i];
 if(flag){if(!c.o){c.f^=1;drawBoard()}return}
 if(c.f||c.o)return;
 if(mstate==='new'){if(!triesLeft()){outOfTries();return}if(prize()){const r=sday();r.n++;store.set('nnt-sweep',r);promo()}plant(i);mstate='play';mtimer=setInterval(()=>{mt=Math.min(999,mt+1);$('#mtime').textContent=String(mt).padStart(3,'0')},1000)}
 if(c.m){c.boom=1;mstate='lost';board.forEach(x=>{if(x.m)x.o=1});clearInterval(mtimer);$('#face').textContent='☹';beep([[300,0,.2],[200,.18,.35]]);if(prize()){const L=triesLeft();setTimeout(()=>dialog('Moth!',L?`<p style="margin:0">A moth got the rack. You have ${L} more ${L>1?'tries':'try'} today. Click the smiley face to play again.</p>`:`<p style="margin:0">A moth got the rack, and that was your last try today. Come back tomorrow for ${TRIES()} more chances at ${esc(S.discountText||'a discount')}!</p>`),400)}}
 else{reveal(i);if(board.every(x=>x.m||x.o)){mstate='won';clearInterval(mtimer);board.forEach(x=>{if(x.m)x.f=1});$('#face').textContent='B)';beep([[523,0,.1],[659,.1,.1],[784,.2,.1],[1047,.3,.3]]);setTimeout(won,300)}}
 drawBoard();
}
function won(){if(prize()){const r=sday();r.w=1;store.set('nnt-sweep',r)}dialog('You cleared the rack!',prize()?`<p style="margin:0">No moths in sight. Your code for ${esc(S.discountText||'a discount')}:</p>${codeBox()}<p class="note">Enter it at checkout.</p>`:`<p style="margin:0">No moths in sight. Nice sweeping!</p>`)}
function drawBoard(){
 const flags=board.filter(c=>c.f).length;$('#mleft').textContent=String(Math.max(0,MN-flags)).padStart(3,'0');if(mstate==='new')$('#mtime').textContent='000';
 $('#board').innerHTML=board.map((c,i)=>`<button class="cell ${c.o?'open':''} ${c.boom?'boom':''} ${c.o&&c.n&&!c.m?'n'+c.n:''}" data-cell="${i}" aria-label="Row ${Math.floor(i/N)+1} column ${i%N+1}${c.f?' flagged':c.o?(c.m?' moth':' '+c.n):''}">${c.f&&!(c.o&&c.m)?'<svg viewBox="0 0 20 20"><path d="M7 3v14M4 17h9" stroke="#000" stroke-width="2"/><path d="M8 3l8 4-8 4z" fill="#f00"/></svg>':c.o&&c.m?'<svg viewBox="0 0 32 32"><use href="#mothi"/></svg>':c.o&&c.n?c.n:''}</button>`).join('');
}
$('#board').addEventListener('contextmenu',e=>{const b=e.target.closest('[data-cell]');if(b){e.preventDefault();clickCell(+b.dataset.cell,true)}});

/* ---------- IM ---------- */
let greeted=false,pointed=false;
const now=()=>new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
function say(who,txt){const l=$('#log'),p=document.createElement('p');p.className=who;if(who==='sys')p.innerHTML=txt;else{const b=document.createElement('b');b.textContent=(who==='me'?me:'Auto response from Thrift_Clerk99')+' ('+now()+'): ';p.append(b,document.createTextNode(txt))}l.append(p);l.scrollTop=l.scrollHeight}
function greet(){if(greeted)return;greeted=true;say('sys','Thrift_Clerk99 is away. Replies here are automatic.');setTimeout(()=>say('them','heyyy :) welcome 2 No New Threads!! ask me about sizes, shipping, drops or selling to us'),500)}
function reply(v){
 const R=[[/size|fit|measure|small|large|big/i,'vintage tags run small!! every piece has flat measurements, tap it on the racks to see them'],[/ship|deliver|mail|send/i,(S.shipping||'we ship fast')+' :)'],[/return|refund|exchange/i,S.returns||'everything is one of one so sales are final'],[/hour|open|visit|store|where|location/i,'check the Shipping & FAQ page for hours n stuff'],[/drop|new|restock|when/i,`next drop: ${S.nextDrop||'soon'}. Sign On to get the heads up`],[/bundle|two|three|multiple|combine|discount|deal|code/i,'buying 2+ pieces? message us before u pay n we send one invoice w one shipping charge. also... win Thrift Sweeper for a code ;)'],[/sell|consign|trade/i,'ooh send pics!! we buy 94-04 stuff'],[/\b(hi+|hey+|hello|sup|yo)\b/i,'heyyy :) what r u hunting for today?'],[/thank|thx|ty\b/i,'np!! <3']];
 return (R.find(([re])=>re.test(v))||[0,'lol for real. a human will get back 2 u soon ;)'])[1];
}
$('#sendf').addEventListener('submit',e=>{e.preventDefault();const v=$('#msg').value.trim();if(!v)return;say('me',v);$('#msg').value='';beep([[660,0,.08]]);setTimeout(()=>{say('them',reply(v));ding();if(!pointed&&contacts()){pointed=true;say('sys','Want a real person? '+contacts())}},800+Math.random()*600)});

/* ---------- sign on ---------- */
$('#signf').addEventListener('submit',e=>{
 const sn=$('#sn').value.trim();if(sn){me=sn.replace(/[^\w.-]/g,'').slice(0,24)||me;store.set('nnt-sn',me)}
 const o=$('#signok');o.hidden=false;
 if(S.newsletterFormAction){e.target.action=S.newsletterFormAction;$('#em').name=S.newsletterEmailField||'email';o.textContent=`${me}, check your inbox to confirm you're on the Buddy List!`;setTimeout(()=>e.target.reset(),100);ding();return}
 e.preventDefault();o.innerHTML=`The mailing list isn't switched on yet.${contacts()?' Follow along: '+contacts():''}`;
});

/* ---------- screensaver ---------- */
let idle=0,sv=null;
const SVC=['#fff','#ff4fb5','#39ff14','#00e5ff','#ffe600','#b388ff','#ff7a00'];
function saverOn(force){if(sv||(!force&&(narrow()||matchMedia('(prefers-reduced-motion: reduce)').matches)))return;const Z=parseFloat(getComputedStyle(document.documentElement).zoom)||1,el=$('#saver');
 el.innerHTML='<svg class="dvd" viewBox="0 0 320 150"><use href="#nntdvd"/></svg>';el.classList.add('on');const d=el.firstChild;
 let ci=1,x,y,vx=(Math.random()<.5?-1:1),vy=(Math.random()<.5?-1:1),last=performance.now();d.style.color=SVC[ci];
 const dims=()=>{const VW=innerWidth/Z,VH=innerHeight/Z,w=Math.round(Math.min(260,VW*.42));return{VW,VH,w,h:w*150/320,sp:Math.max(70,Math.min(VW,VH)*.16)}};
 let D=dims();x=Math.random()*(D.VW-D.w);y=Math.random()*(D.VH-D.h);d.style.width=D.w+'px';
 sv={t:last,resize:()=>{D=dims();d.style.width=D.w+'px'}};addEventListener('resize',sv.resize);
 const f=now=>{if(!sv)return;const dt=Math.min(.05,(now-last)/1000);last=now;x+=vx*D.sp*dt;y+=vy*D.sp*dt;let hx=0,hy=0;
  if(x<=0){x=0;vx=1;hx=1}else if(x>=D.VW-D.w){x=D.VW-D.w;vx=-1;hx=1}
  if(y<=0){y=0;vy=1;hy=1}else if(y>=D.VH-D.h){y=D.VH-D.h;vy=-1;hy=1}
  if(hx||hy){ci=(ci+1+Math.floor(Math.random()*(SVC.length-2)))%SVC.length;d.style.color=SVC[ci]}
  if(hx&&hy){el.classList.remove('corner');void el.offsetWidth;el.classList.add('corner')}
  d.style.transform=`translate(${x}px,${y}px)`;requestAnimationFrame(f)};requestAnimationFrame(f)}
function wakeUp(){idle=0;if(sv&&performance.now()-sv.t>800){removeEventListener('resize',sv.resize);sv=null;$('#saver').classList.remove('corner');$('#saver').classList.remove('on');$('#saver').innerHTML=''}}
['pointermove','pointerdown','keydown','wheel','touchstart'].forEach(ev=>addEventListener(ev,wakeUp,{passive:true}));
setInterval(()=>{if(++idle>=90)saverOn()},1000);

/* ---------- clicks ---------- */
document.addEventListener('click',e=>{
 const t=e.target.closest('button,a,li[data-trk]');
 if(!e.target.closest('#smenu,#start'))closeStart();
 if(!t)return;const d=t.dataset;
 if(d.open)openW(d.open);
 if(d.go)go(d.go);
 if(d.cat){cat=d.cat;const ww=$('#w-web');if(ww.matches('.hidden,.min')||narrow())openW('w-web');if(view!=='shop')go('shop');else render();if('jump' in d)setTimeout(()=>{const r=$('#racks');if(r)r.scrollIntoView({behavior:'smooth'})},30)}
 if(d.item){if(location.hash==='#item-'+d.item)openItem(d.item);else location.hash='item-'+d.item}
 if(d.add){if(!bag.includes(d.add))bag.push(d.add);lastAdd=d.add;bagUI();render(1);refreshItem();if(!narrow())openW('w-bag');beep([[523,0,.08],[784,.08,.12]]);toast(d.add)}
 if(d.rm){bag=bag.filter(i=>i!==d.rm);bagUI();if(view==='shop')render(1)}
 if(d.gal){const g=$('#gal');g.scrollBy({left:g.clientWidth*d.gal,behavior:'smooth'})}
 if('min' in d)hideW(t.closest('.win'),'min');
 if('close' in d)hideW(t.closest('.win'),'hidden');
 if(d.task){const w=$('#'+d.task);if(w.classList.contains('min'))openW(w.id);else if(w.classList.contains('top')&&!narrow())hideW(w,'min');else openW(w.id)}
 if(d.trk){stopAmp();ti=+d.trk;ampUI();playAmp()}
 if(d.cell)clickCell(+d.cell,flagMode);
 if('dclose' in d)$('#dlg').classList.remove('on');
 switch(t.id){
  case'back':history.back();break;case'fwd':history.forward();break;
  case'undo':case'undo2':if(lastAdd){bag=bag.filter(i=>i!==lastAdd);bagUI();render(1);refreshItem();lastAdd=null;bagUI();beep([[784,0,.08],[523,.08,.12]])}hideToast();break;
  case'toastx':hideToast();break;
  case'clear':bag=[];bagUI();render(1);break;
  case'checkout':checkout();break;
  case'copybag':copy('Hi! I\'d like to buy these together:\n'+bagItems().filter(p=>!p.sold).map(p=>`- ${p.name} (${pr(p)}) https://nonewthreads.shop/#item-${p.id}`).join('\n'),t);break;
  case'share':copy('https://nonewthreads.shop/#item-'+cur,t);break;
  case'mute':muted=!muted;store.set('nnt-mute',muted);vol();break;
  case'aplay':playing?pauseAmp():playAmp();break;
  case'astop':stopAmp();break;
  case'anext':case'aprev':skip(t.id==='anext'?1:-1);break;
  case'face':if(!triesLeft()&&mstate!=='play'){outOfTries();break}newGame();break;
  case'copycode':copy(S.discountCode,t);break;
  case'flag':flagMode=!flagMode;t.textContent='Flag: '+(flagMode?'on':'off');t.setAttribute('aria-pressed',flagMode);t.classList.toggle('on',flagMode);break;
  case'start':{const m=$('#smenu'),o=!m.classList.contains('open');m.classList.toggle('open',o);t.classList.toggle('on',o);t.setAttribute('aria-expanded',o);if(o)m.querySelector('button').focus();break}
  case'saverbtn':closeStart();setTimeout(()=>saverOn(true),150);break;
  case'shut':stopAmp();$('#off').classList.add('on');$('#off').focus();break;
 }
 if(t.closest('#smenu')&&t.id!=='shut')closeStart();
});
$('#avol').addEventListener('input',setVol);
$('#aseek').addEventListener('input',e=>{if(TR[ti].src&&aud&&aud.duration){aud.currentTime=e.target.value/1000*aud.duration;$('#atime').textContent=mmss(aud.currentTime)}});
document.addEventListener('keydown',e=>{const li=e.target.closest&&e.target.closest('li[data-trk]');if(li&&(e.key==='Enter'||e.key===' ')){e.preventDefault();li.click()}});
function refreshItem(){if(cur&&!$('#w-item').classList.contains('hidden')){const sc=$('#props').scrollTop;openItem(cur);$('#props').scrollTop=sc}}
function toast(id){const p=byId(id);if(!p)return;lastAdd=id;$('#toastm').textContent=`Added ${p.name} to your bag.`;$('#toast').hidden=false;clearTimeout(toastT);toastT=setTimeout(hideToast,8000)}
function hideToast(){$('#toast').hidden=true;clearTimeout(toastT)}
function closeStart(){$('#smenu').classList.remove('open');$('#start').classList.remove('on');$('#start').setAttribute('aria-expanded','false')}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeStart();$('#dlg').classList.remove('on')}if(e.target.id==='gal'&&/Arrow(Left|Right)/.test(e.key)){e.preventDefault();e.target.scrollBy({left:e.target.clientWidth*(e.key==='ArrowLeft'?-1:1),behavior:'smooth'})}});
const startUp=()=>{$('#off').classList.remove('on');beep([[392,0,.15],[523,.15,.15],[659,.3,.15],[784,.45,.35]])};
$('#off').addEventListener('click',startUp);$('#off').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')startUp()});
const tick=()=>$('#clock').textContent=now();tick();setInterval(tick,15000);

/* ---------- start up ---------- */
try{if(!sessionStorage.getItem('nnt-s')){sessionStorage.setItem('nnt-s','1');store.set('nnt-visits',store.get('nnt-visits',0)+1)}}catch(e){}
function seo(){const ld={"@context":"https://schema.org","@type":"ClothingStore","name":"No New Threads","url":"https://nonewthreads.shop/","description":"Vintage 90s and Y2K clothing, one of each.","sameAs":[S.instagram&&'https://instagram.com/'+S.instagram.replace(/^@/,''),S.tiktok&&'https://www.tiktok.com/@'+S.tiktok.replace(/^@/,'')].filter(Boolean),"makesOffer":live().map(p=>({"@type":"Offer","price":p.price,"priceCurrency":"USD","availability":"https://schema.org/InStock","url":"https://nonewthreads.shop/#item-"+p.id,"itemOffered":{"@type":"Product","name":p.name,"description":[p.details,p.condition].filter(Boolean).join(' ')}}))};const s=document.createElement('script');s.type='application/ld+json';s.textContent=JSON.stringify(ld);document.head.append(s)}
async function load(){
 const get=async f=>{const r=await fetch(f,{cache:'no-cache'});if(!r.ok)throw new Error(f+' could not be loaded ('+r.status+')');const tx=await r.text();try{return JSON.parse(tx)}catch(err){throw new Error(f+' has a typo: '+err.message)}};
 try{const[pj,sj]=await Promise.all([get('products.json'),get('settings.json')]);P=(pj.products||[]).filter(p=>p&&p.id&&p.name);LB=pj.lookbook||[];S=sj||{}}
 catch(err){$('#page').innerHTML=`<div class="sec"><h2>This page cannot be displayed</h2><p class="err">${esc(err.message)}</p><p>Check the file for a missing comma or quote mark, then reload.</p></div>`;$('#stat').textContent='Error';return}
 buddies();bagUI();vol();ampUI();route();seo();promo();
}
focusW($('#w-web'));if(!narrow())greet();
window.addEventListener('hashchange',route);
load();
}
