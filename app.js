
const BODY=`
<div class="hero"><div class="hr"><div><h1 id="hn"></h1><p id="ht"></p></div></div>
<div class="chips"><a class="chip" id="hp" hidden></a><button class="chip" id="edit">👤 Maʼlumotlarim</button></div></div>
<div class="info" id="info"></div>
<div class="closed" id="closed" hidden>Hozircha buyurtma qabul qilinmaydi</div>
<div class="grid" id="g"></div>
<div class="bar" id="bar"><button class="btn" id="open">Buyurtmani koʻrish · <span id="bt"></span></button></div>
<div class="ov" id="gate"><div class="sheet"><h2 style="margin-top:0">Xush kelibsiz! 👋</h2><div class="ds" style="margin-bottom:14px">Buyurtma berish uchun maʼlumotlaringizni kiriting.</div>
<input id="rn" placeholder="Ismingiz" autocomplete="name"><input id="rp" placeholder="Telefon: +998 90 123 45 67" inputmode="tel" autocomplete="tel">
<textarea id="ra" rows="2" placeholder="Yetkazib berish manzili (koʻcha, uy, moʻljal)"></textarea><div class="err" id="re"></div>
<button class="btn" id="rs">Davom etish</button></div></div>
<div class="ov" id="ov1"><div class="sheet"><div id="pim"></div><div class="in2"><h2 id="pn"></h2><div class="ds" id="pd"></div><div style="margin-top:6px;font-weight:700" id="pp"></div>
<div class="row"><button id="mn">−</button><div id="kg"></div><button id="pl">+</button></div><div class="tot">Jami: <b id="pt"></b></div>
<button class="btn" id="add">Qoʻshish</button><button class="x" id="c1">Bekor qilish</button></div></div></div>
<div class="ov" id="ov2"><div class="sheet"><div class="in2"><h2>Sizning buyurtmangiz</h2><div id="list"></div><div class="tot" style="margin-top:12px">Umumiy: <b id="all"></b></div>
<div class="box" id="prof"></div><button class="btn" id="send" style="margin-top:14px">Yuborish</button><div class="note" id="msg"></div><button class="x" id="c2">Yopish</button></div></div></div>
<div class="ov" id="ov3" style="z-index:8"><div class="sheet"><div class="in2"><h2>🔔 Muhim eslatma</h2><ul class="nt" id="nt"></ul>
<button class="btn" id="ok">Tushunarli, yuborish</button><button class="x" id="no">Orqaga</button></div></div></div>
`;
document.getElementById('root').innerHTML=BODY;
const C=window.CONFIG;
const $=i=>document.getElementById(i),f=n=>Math.round(n).toLocaleString('ru-RU')+' soʻm',
esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
cleanIg=s=>String(s||'').trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i,'').replace(/^@/,'').split(/[\/?]/)[0];
let me=null,cart={},cur=null,kg=1,D=null;
const off=x=>x.on===false||C.open===false;
const pic=x=>x.img?`<img class="im" src="${esc(x.img)}" alt="${esc(x.n)}">`:`<div class="im ph">${esc(x.n)}</div>`;
const total=()=>C.items.reduce((s,x)=>s+(cart[x.id]||0)*x.p,0);
function infoDraw(){const ig=cleanIg(C.ig),tg=String(C.tg||'').trim();
$('info').innerHTML=`<div class="ih"><b>${esc(C.name)}</b><span>🕓 Ish vaqti</span></div><div class="ihr">${esc(C.hours||'')}</div><div class="fl">Bizni Instagram va Telegram orqali kuzating</div><div class="lk">${ig?`<a class="lb ig" target="_blank" rel="noopener" href="https://instagram.com/${esc(ig)}">Instagram</a>`:''}${tg?`<a class="lb tg2" target="_blank" rel="noopener" href="https://t.me/${esc(tg)}">Telegram</a>`:''}</div>`}
function head(){document.documentElement.style.setProperty('--ac',C.accent||'#ff5a1f');$('hn').textContent=C.name;$('ht').textContent=C.tag;
const p=$('hp');if(C.phone){p.hidden=false;p.textContent='📞 '+C.phone;p.href='tel:'+C.phone.replace(/[^\d+]/g,'')}else p.hidden=true;$('closed').hidden=C.open!==false;infoDraw()}
function draw(){$('g').innerHTML=C.items.map(x=>`<button class="card${cart[x.id]?' in':''}${off(x)?' off':''}${x.on===false?' sold':''}" data-i="${x.id}">${pic(x)}<div class="t"><b>${esc(x.n)}</b><span>${x.on===false?'Yoʻq, qolmadi':f(x.p)+' / kg'}</span>${cart[x.id]?`<em>${cart[x.id]} kg</em>`:''}</div></button>`).join('');
const t=total();$('bar').style.display=t?'block':'none';$('bt').textContent=f(t)}
// roʻyxatdan oʻtish
function load(){try{const o=JSON.parse(localStorage.getItem('me'));if(o&&o.n&&o.p&&o.a)return o}catch(e){}return null}
function gate(){$('rn').value=me?me.n:'';$('rp').value=me?me.p:'+998 ';$('ra').value=me?me.a:'';$('re').textContent='';$('gate').style.display='flex'}
$('rs').onclick=()=>{const n=$('rn').value.trim(),p=$('rp').value.trim(),a=$('ra').value.trim();
if(n.length<2)return $('re').textContent='Ismingizni kiriting.';if(p.replace(/\D/g,'').length<9)return $('re').textContent='Telefon raqamini toʻliq kiriting.';if(a.length<5)return $('re').textContent='Yetkazib berish manzilini kiriting.';
me={n,p,a};try{localStorage.setItem('me',JSON.stringify(me))}catch(e){}$('gate').style.display='none'};
$('edit').onclick=gate;
// mahsulot
const upd=()=>{$('kg').textContent=kg+' kg';$('pt').textContent=f(kg*cur.p)};
$('g').onclick=e=>{const b=e.target.closest('.card');if(!b||!me)return;const x=C.items.find(y=>y.id==b.dataset.i);if(!x||off(x))return;cur=x;kg=cart[x.id]||1;
$('pim').innerHTML=pic(x);$('pn').textContent=x.n;$('pd').textContent=x.d||'';$('pp').textContent=f(x.p)+' / kg';upd();$('ov1').style.display='flex'};
$('mn').onclick=()=>{if(kg>0.5){kg=Math.round((kg-0.5)*10)/10;upd()}};$('pl').onclick=()=>{kg=Math.round((kg+0.5)*10)/10;upd()};
$('add').onclick=()=>{cart[cur.id]=kg;$('ov1').style.display='none';draw()};$('c1').onclick=()=>{$('ov1').style.display='none'};
// buyurtma
$('open').onclick=()=>{$('list').innerHTML=C.items.filter(x=>cart[x.id]).map(x=>`<div class="li"><span>${esc(x.n)} — ${cart[x.id]} kg</span><b>${f(cart[x.id]*x.p)}</b></div>`).join('');
$('all').textContent=f(total());$('prof').textContent='👤 '+me.n+'\n📞 '+me.p+'\n📍 '+me.a;$('msg').textContent='';$('ov2').style.display='flex'};
$('c2').onclick=()=>{$('ov2').style.display='none'};
$('send').onclick=()=>{$('nt').innerHTML=(C.notes||[]).map((t,i)=>`<li><i>${['💳','🤝','📌','✅','ℹ️'][i%5]}</i><span>${esc(t)}</span></li>`).join('');$('ov3').style.display='flex'};
$('no').onclick=()=>{$('ov3').style.display='none'};
$('ok').onclick=()=>{$('ov3').style.display='none';doSend()};
function doSend(){let t='🛒 YANGI BUYURTMA\n\n';C.items.forEach(x=>{if(cart[x.id])t+='• '+x.n+': '+cart[x.id]+' kg = '+f(cart[x.id]*x.p)+'\n'});
t+='\nJami: '+f(total())+'\n\nIsm: '+me.n+'\nTel: '+me.p+'\nManzil: '+me.a;const ig=cleanIg(C.ig);
const go=()=>{if(!ig){$('msg').textContent='Buyurtma nusxalandi, lekin Instagram hali ulanmagan. Iltimos, doʻkon bilan bogʻlaning.';return}
$('msg').textContent='Buyurtma nusxalandi. Instagram ochiladi — xabar maydoniga “Joylashtirish” (paste) qilib yuboring.';setTimeout(()=>window.open('https://ig.me/m/'+ig,'_blank'),700)};
const fb=()=>{const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove()};
try{navigator.clipboard.writeText(t).then(go,()=>{fb();go()})}catch(e){fb();go()}}
head();draw();me=load();if(!me)gate();
