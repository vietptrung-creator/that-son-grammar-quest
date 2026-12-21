/* Back to Roots: Thất Sơn Grammar Quest – mã game. Dữ liệu câu hỏi đến từ js/data.js */
function startGame(D){
/* ================= SPRITES ================= */
const PAL={k:'#1A1210',o:'#F28C28',d:'#B9560F',w:'#FFF7EA',p:'#F2A1A8',r:'#E53C32',y:'#F2C14E',v:'#6B4FA0',n:'#8B5A2B',s:'#E8C07A',g:'#3E8C5A',b:'#9FD3E6',u:'#2F5F8A',e:'#93A1A3',t:'#C9D3DA'};
const SPR={
 cub:["................","..kk........kk..",".kpok......kopk.",".koookkkkkkoook.","kooooookkooooook","koooookookoooook","kookwoooooowkook","kookkooooookkook","kdoowwwwwwwwoodk","kdowwwwkkwwwwodk","koowwkwkkwkwwook",".koowwwwwwwwook.","..kkoowwwwookk..","..kdoowwwwoodk..","..kooowwwwoook..","..kwwkkkkkkwwk.."],
 elder:["................","..kk........kk..",".kpok......kopk.",".koookkkkkkoook.","kooooookkooooook","kwwwookookoowwwk","kookwoooooowkook","kookkooooookkook","kdoowwwwwwwwoodk","kdowwwwkkwwwwodk","koowwkwkkwkwwook",".kwwwwwwwwwwwwk.","..kwwwwwwwwwwk..","...kwwwwwwwwk...","....kwwwwwwk....",".....kwwwwk....."],
 stork:["................",".....kkkk.......","....kwwwwk......","....kwrwwk......","oooooowwwk......","....kkwwwk......","......kwwk......","......kwwk......","......kwwwkkk...",".....kwwwwwwwkk.",".....kwwwwwwkkkk","......kwwwwkkk..",".......kkkkk....","........o.o.....","........o.o.....",".......oo.oo...."],
 boss:["....y.y.y.......","....kyyyyk......","....kwwwwk......","....kwrwwk......","oooooowwwk......","....kkwwwk......","......kwwk......","......kwwk......","......kwwwkkk...",".....kwwwwwwwkk.",".....kwwwwwwkkkk","......kwwwwkkk..",".......kkkkk....","........o.o.....","........o.o.....",".......oo.oo...."],
 bat:["................","..k..........k..",".kvk........kvk.",".kvvk......kvvk.","kvvvvk.kk.kvvvvk","kvvvvvkvvkvvvvvk","kvvvvkvvvvkvvvvk","kvvvkvrvvrvkvvvk",".kvvkvvvvvvkvvk.","..kvkvwvvwvkvk..","...kkvvvvvvkk...",".....kvvvvk.....","......kvvk......",".......kk.......","................","................"],
 scare:["......kkkk......",".....knnnnk.....","....knnnnnnk....","...kkkkkkkkkk...","....kssssssk....","....kskssksk....","....kssssssk....","....ksskkssk....","..kkkkggggkkkk..","..ksggggggggsk..","..k.kggggggk.k..","....kggggggk....","....kgnggngk....",".....kggggk.....",".......nn.......","......nnnn......"],
 ghost:["................","......kkkk......",".....kbbbbk.....","....kbbbbbbk....","....kbkbbkbk....","....kbbbbbbk....","....kbbkkbbk....","....kbbbbbbk....","...kbbbbbbbbk...","...kbkbbbbkbk...","..kkkkkkkkkkkk..","..knnnnnnnnnnk..","...knnnnnnnnk...","....kkkkkkkk....","uu..uu..uu..uu..","................"],
 fish:["................","................","................","......kkkkkkk...","....kkgggggggk..","...kgggnggnggk.k","..kgwkgggggggkgk",".kgggggggggggggk",".krrgggnggngggk.","..kgggggggggkgk.","...kkgggggggk.kk",".....kkkkkkk....","................","................","................","................"],
 statue:["......kkkk......",".....ksyysk.....",".....kssssk.....","....kssssssk....","....kskssksk....","....kssssssk....","....ksskkssk....",".....kssssk.....",".kkksssssssskkk.",".kssssssssssssk.",".ksnssssssssnsk.","..kssssssssssk..","..ksssyyyysssk..","..kssssssssssk..","..kkkkkkkkkkkk..",".knnnnnnnnnnnnk."],
 croc:["................","......k.k.k.....",".....kgkgkgk....","...kkkgggggggk..","..kgggggggggggk.",".kgrgggggggggggk","kgggggggggggggk.","kwwggggggggggk..","kkwwkgggggggk...",".kkkkkkkkkkkk...",".kg.kg.kg.kg.kg.",".kk.kk.kk.kk.kk.","................","................","................","................"],
 snake:["................","...kkkkk........","..kgggggk.......",".kgrgggggk......",".kggggggggk.....","rrkwkkkgggk.....","...kk.kgggk.....","......kgggk..kk.",".....kgggk..kygk","....kgggk..kygk.","...kgggkkkkgggk.","..kggggggggggggk","..kgyygyyygyyggk","..kggggggggggggk","...kkkkkkkkkkkk.","................"],
 elephant:["................",".....kkkkkkkk...","..kkkeeeeeeeek..",".keeeektteeeeek.",".kekeekttkeeeeek",".keeeeekkeeeeeek","keekeeeeeeeeeeek","keekwweeeeeeeekk","kek.kwkeeeeeeekk","kek..keeeeeeeek.","keek.keeeeeeeek.",".kk..keekkkkeek.",".....keek..keek.",".....keek..keek.",".....kttk..kttk.",".....kkkk..kkkk."],
 parrot:["................",".....kkkkk......","....kgggggk.....","...kgwkgggk.....","..krrgggggk.....",".krrrkggggk.....",".krk.kggggkk....","..k.kyggguuuk...","....kyygguuuk...","....kyygguubuk..",".....kyyguubuk..","......kygguubk..",".......kkkuurk..","nnnnnnnokonnkrrk","..........k.krrk",".............kk."],
 water:[".......kk.......","......kbbk......",".....kbwbbk.....","....kbwbbbbk....","...kbbbbbbbbk...","..kbbbbbbbbbbk..","..kbkkbbbbkkbk..",".kbbkwkbbkwkbbk.",".kbbkkkbbkkkbbk.",".kbbbbbbbbbbbbk.",".kbbkkkkkkkkbbk.",".kubkwwkkwwkbuk.","..kubkkkkkkbuk..","..kuuubbbbuuuk..","...kkuuuuuukk...",".bb.kkkkkkkk.bb."],
 well:[".....kkkkkk.....","....kvvvvvvk....","...kvvvvvvvvk...","...kvwwvvwwvk...","...kvwkvvwkvk...",".kkkvvvvvvvvkkk.","kvvkvvkkkkvvkvvk","kvvkvvkwwkvvkvvk",".kk.kvvkkvvk.kk.",".kkkkkkkkkkkkkk.",".keettetteetetk.",".kkkkkkkkkkkkkk.","..ketetteetetk..","..kteetteteetk..","..ketteetteetk..","..kkkkkkkkkkkk.."],
 dragon:["................","...y..y.........","..ky.ky...kkkk..",".krrrrrk.krrrrk.","krwkrrrrkrrkkrrk","krrrrrrrrrk.krrk","kykrrkrrrrk.krrk",".kkkk.krrk..krrk","......krrkkkrrk.",".....krrrrrrrk..","....krryyyrrk...","....krrrrrrk....",".....krkkrrkk...",".....kyk.krrrkk.",".........kkrrrrk","...........kkkk."],
 phoenix:[".....y.y........",".....kykk.......","....kooook......","..ykkowkok...kk.","...ykoooook.kyyk","....kkooookkyook",".....koooookooyk","....koorrroooyk.","...kooorrrrooyk.","...koooorrrook..","....koooooook...",".....kkkookkrk..","......yky.krrok.","......yky.krroyk",".....yy.yy.krroy","............kkk."],
 crab:[".....kkkkkk.....","...kknnnnnnkk...","..knnsnnnnsnnk..",".knnsnnnnnnsnnk.",".knrnnnnnnnnrnk.",".knnnnnddnnnnnk.",".kknndnnnndnnkk.","..kkkkkkkkkkkk..",".kyk.kddddk.kyk.","..kykddnnddkyk..","...kkddnnddkk...","....kkddddkk....","......kddk......",".......dk.......",".......dk.......",".......dk......."],
 king:["...y..yy..y.....","...yy.yy.yy.....","...yyyryyyy.....","..kkkkkkkkkkk...",".kvvvvvvvvvvvk..",".kvrrvvvvvrrvk..",".kvvrrvvvrrvvk..",".kvvvvvvvvvvvk..",".kvkwkwkwkwkvk..",".kvkkkkkkkkkvk..",".kvkwkwkwkwkvk..","kkkvvvvvvvvvkkk.","kvvkvvvvvvvkvvk.","kvk.kvvvvvk.kvk.","....kvk.kvk.....","....kkk.kkk....."]
};
function px(name,flip,over){
  const P=over?Object.assign({},PAL,over):PAL;
  const g=SPR[name],h=g.length,w=g[0].length;let r='';
  for(let y=0;y<h;y++){let x=0;while(x<w){const c=g[y][x];if(c==='.'){x++;continue}let e=x;while(e<w&&g[y][e]===c)e++;r+=`<rect x="${x}" y="${y}" width="${e-x}" height="1" fill="${P[c]}"/>`;x=e}}
  return `<svg class="px" viewBox="0 0 ${w} ${h}" ${flip?'style="transform:scaleX(-1)"':''} aria-hidden="true">${r}</svg>`;
}

/* ================= DATA ================= */
const STAGES=[{n:'Hổ Con',at:0},{n:'Hổ Tơ',at:2},{n:'Hổ Săn',at:4},{n:'Hổ Chiến',at:6},{n:'Chúa Sơn Lâm',at:8},{n:'Hổ Có Cánh',at:10}];
const LEVELS=window.TSGQ_LEVELS; /* js/levels.js */
const MAPS=D.maps;
const PRAISE=['Vồ trúng rồi!','Chuẩn luôn!','Hổ Con giỏi lắm!','Trúng đòn!','Quá đỉnh!'];

/* ================= STATE ================= */
const KEY='tsgq-v1';
function blank(){return{name:'',xp:0,cleared:[],codes:{},missed:[],cards:[],streak:{last:'',n:0},sound:true,best:{}}}
let S=blank();
try{const raw=localStorage.getItem(KEY);if(raw)S=Object.assign(blank(),JSON.parse(raw))}catch(e){}
if(S.mapv!==2){S.codes={};S.missed=[];S.mapv=2} /* bản đồ mới: mã lỗi đổi thành "màn.lỗi" */
/* Mã Hổ: mã riêng của từng người chơi, dùng để lưu tiến độ về Google Sheet và chơi tiếp trên máy khác */
const MAHO=/^HO-[A-HJ-NP-Z2-9]{8}$/;
function newMaHo(){const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',b=new Uint8Array(8);(window.crypto||{getRandomValues:x=>x.forEach((_,i)=>x[i]=Math.random()*256)}).getRandomValues(b);return 'HO-'+[...b].map(x=>a[x%32]).join('')}
if(!MAHO.test(S.maho||'')){S.maho=newMaHo();save()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const $=id=>document.getElementById(id);
function stageIdx(){let i=0;STAGES.forEach((s,k)=>{if(S.cleared.length>=s.at)i=k});return i}

/* ================= SOUND ================= */
let AC=null;
function tone(f,d,type,vol,slide){if(!S.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,AC.currentTime);if(slide)o.frequency.exponentialRampToValueAtTime(slide,AC.currentTime+d);g.gain.setValueAtTime(vol||.08,AC.currentTime);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
const sfx={
 hit(){tone(520,.08);setTimeout(()=>tone(780,.1),70)},
 bad(){tone(180,.25,'sawtooth',.07,90);try{navigator.vibrate&&navigator.vibrate(120)}catch(e){}},
 roar(){tone(110,.5,'sawtooth',.1,60);tone(220,.4,'square',.05,90)},
 win(){[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,.16),i*120))}
};

/* ================= NAV ================= */
const SCREENS=['home','map','lesson','battle','reward','book','cards','chain','chal','pb','ah'];
function show(n){SCREENS.forEach(s=>$('s-'+s).hidden=s!==n);window.scrollTo(0,0);if(n==='map')renderMap();if(n==='book')renderBook();if(n==='cards')renderCards();if(n!=='chal')clearInterval(chTimer);if(n==='pb')renderPB();if(n==='ah')renderAH();if(n==='chain'){$('ch-elder').innerHTML=px('elder');renderChain()}}
document.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>show('map'));
let toastT;function toast(t){let el=document.querySelector('.toast');if(!el){el=document.createElement('div');el.className='toast';document.body.appendChild(el)}el.textContent=t;el.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>el.hidden=true,2600)}

/* ================= HOME ================= */
$('home-elder').innerHTML=px('elder');
$('tname').value=S.name;
if(S.name){$('home-say').innerHTML=`Chào <b>${esc(S.name)}</b>! Ông Hổ đợi em nãy giờ. Đi tiếp thôi!`;$('go-map').textContent='Tiếp tục hành trình'}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
$('nameform').onsubmit=e=>{e.preventDefault();$('go-map').click()};
$('go-map').onclick=()=>{const v=$('tname').value.trim();if(!v){$('tname').focus();toast('Em nhập tên trước nhé, để thầy cô biết bài của ai.');return}S.name=v;save();tone(660,.08);show('map')};

/* ================= MAP ================= */
function renderMap(){
 const si=stageIdx();
 $('tb-ava').innerHTML=px('cub');$('tb-name').textContent=S.name||'Hổ Con';$('tb-stage').textContent=STAGES[si].n;
 $('tb-xp').textContent=S.xp;$('tb-streak').textContent=S.streak.n;$('snd').textContent=S.sound?'🔊':'🔇';
 $('stages').innerHTML=STAGES.map((s,k)=>`<div class="stg ${k<=si?'on':''} ${k===5?'wing':''}"><i></i>${s.n}</div>`).join('');
 let next=1;while(next<=10&&S.cleared.includes(next))next++;let h='';
 for(let k=LEVELS.length-1;k>=0;k--){
  const L=LEVELS[k],n=k+1,done=S.cleared.includes(n),here=n===next,st=done?'done':here?'open':'ready';
  h+=`<button class="node ${st} ${n===10?'final':''}" data-lv="${n}">
   <span class="pin">${done?'✓':n===10?'⛰':n}</span>
   ${here?`<span class="here">${px('cub')}</span>`:''}
   <span class="card"><span class="cinfo"><h3>${esc(L.n)}</h3><span class="g">${esc(L.g)}</span><span class="mon">👾 ${esc(L.m)}</span></span><span class="cspr">${px(L.spr)}</span></span></button>`;
 }
 h+=`<div class="start"><span class="pin">🏫</span><div><b>Ba Chúc</b><small>Điểm xuất phát của bầy Hổ Con</small></div></div>`;
 $('trail').innerHTML=h;
 $('trail').querySelectorAll('.node').forEach(b=>b.onclick=()=>openLevel(+b.dataset.lv));
 $('d-cnt').textContent=S.cards.length+'/10';
 {const st=S.chain||{},eo=exOpen();$('mg-chain-s').textContent=Object.values(st).filter(x=>x&&x.done).length+'/15 ải';
  $('mg-va-s').textContent=pbWins()+' trùm đã hạ';
  $('mg-ex').classList.toggle('lock',!eo);$('mg-ex-i').textContent=eo?(S.ex&&S.ex.wings?'🪽':'🔥'):'🔒';
  $('mg-ex-s').textContent=!eo?exNeedText():S.ex&&S.ex.best!=null?'Kỷ lục '+S.ex.best+'/15':'Đã mở!';}
 $('d-review').classList.toggle('hot',weakTotal()>0);
 const here=$('trail').querySelector('.node.open');if(here)setTimeout(()=>here.scrollIntoView({block:'center'}),60);
}
$('snd').onclick=()=>{S.sound=!S.sound;save();$('snd').textContent=S.sound?'🔊':'🔇'};
let LV=1;
function openLevel(n){
 const L=LEVELS[n-1],M=MAPS[n-1];
 if(!M){toast(`Màn ${n} đang cập nhật câu hỏi, em thử màn khác nhé.`);return}
 LV=n;
 $('lesson-lbl').textContent=`Màn ${n} · ${L.n}`;
 $('lesson-elder').innerHTML=px('elder');
 $('lesson-say').innerHTML=`${esc(L.say)} Nắm được chiêu này, em hạ được <b>${esc(L.m)}</b>.`;
 $('lesson-body').innerHTML=`<h3>${esc(M.ten)}</h3>${M.r.map(x=>`<div class="tip2">${x}</div>`).join('')}<div class="egl">💡 ${M.eg}</div>
  <h3>Sáu lỗi quái hay gài</h3><div class="traps">${L.err.map((e,i)=>`<div class="trap"><span class="code">${n}.${i+1}</span><span><b>${esc(e[0])}</b><small><s>${esc(e[1])}</s> → <em>${esc(e[2])}</em></small></span></div>`).join('')}</div>`;
 show('lesson');
}
$('d-book').onclick=()=>show('book');
$('d-cards').onclick=()=>show('cards');
$('d-review').onclick=startReview;
$('book-review').onclick=startReview;
$('to-battle').onclick=()=>startBattle('practice');

/* ================= BATTLE ================= */
/* B.list: [màn, số thứ tự câu trong MAPS[màn-1].q] */
let B=null,LASTP=null;
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
const itemOf=r=>MAPS[r[0]-1].q[r[1]];
const refKey=r=>r[0]+':'+r[1];
function codeInfo(c){const [n,i]=String(c).split('.').map(Number),L=LEVELS[n-1];return{L,n,e:L.err[i-1]}}
function levelList(n,boss){const M=MAPS[n-1];return M.q.map((q,i)=>[n,i]).filter(r=>itemOf(r).boss===boss)}
function startBattle(mode,list){
 const boss=mode==='boss',rev=mode==='review';
 B={mode,list:list||(boss?shuffle(levelList(LV,true)).slice(0,5):shuffle(levelList(LV,false)).slice(0,10)),i:0,combo:0,right:0,wrong:0,hpMax:boss?5:10,errs:{}};
 B.hp=B.hpMax;
 const L=LEVELS[(rev?B.list[0][0]:LV)-1];
 $('b-phase').textContent=rev?'Nhiệm vụ cá nhân · Quái quay lại':`Màn ${LV} · ${boss?'Trùm màn':'Luyện tập'}`;
 $('b-title').textContent=rev?'Quái của em quay lại':boss?L.boss:'Đánh quái nhỏ';
 $('b-foename').textContent=rev?'Bầy quái quay lại':boss?L.boss:L.m;
 $('f-hero').innerHTML=px('cub');drawFoe(L,boss);
 $('b-hearts').hidden=!boss;document.querySelector('.hp').hidden=boss;
 show('battle');drawHud();askQ();
}
function drawFoe(L,boss){$('f-foe').innerHTML=(boss&&!L.crowned?'<span class="crown">👑</span>':'')+px(boss&&L.sprBoss?L.sprBoss:L.spr);$('f-foe').classList.toggle('big',boss)}
function drawHud(){
 $('b-hp').style.width=(B.hp/B.hpMax*100)+'%';
 if(B.mode==='boss')$('b-hearts').textContent='❤️'.repeat(B.hp)+'🖤'.repeat(B.hpMax-B.hp);
 const c=$('b-combo');c.textContent=B.combo>=3?`🔥 Chuỗi ${B.combo}`:`Chuỗi ${B.combo}`;c.classList.toggle('hot',B.combo>=3);
}
function askQ(){
 const ref=B.list[B.i],q=itemOf(ref),total=B.list.length,need=B.mode==='boss'?' · cần đúng 4/5':'';
 let opts=null,body;
 if(B.mode==='review')drawFoe(LEVELS[ref[0]-1],false);
 if(q.k==='err'){
  let n=0;const sent=q.p.map(x=>typeof x==='string'?esc(x):`<button class="seg" data-k="${n}">${esc(x[0])}<sup>${'ABCD'[n++]}</sup></button>`).join('');
  body=`<p class="qtext errline">${sent}</p><div class="lbl" style="margin-top:8px">Bắt lỗi: chạm vào phần sai, hoặc chọn chữ cái</div><div class="opts errpick" id="opts">${[0,1,2,3].map(j=>`<button class="opt" data-k="${j}"><span>${'ABCD'[j]}</span></button>`).join('')}</div>`;
 }else{
  opts=shuffle(q.o);
  body=`<p class="qtext">${esc(q.q).replace(/___/g,'<span class="blank">?</span>')}</p><div class="opts" id="opts">${opts.map((o,k)=>`<button class="opt" data-k="${k}"><span class="k">${'ABCD'[k]}</span><span>${esc(o[0])}</span></button>`).join('')}</div>`;
 }
 $('b-body').innerHTML=`<div class="progress"><span>Câu ${B.i+1}/${total}${need}</span><span>⭐ ${S.xp}</span></div><div class="qcard" id="qc">${body}<div id="fbx"></div></div>`;
 $('qc').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>answer(ref,opts,+b.dataset.k));
}
function answer(ref,opts,k){
 const box=$('qc');if(box.classList.contains('locked'))return;box.classList.add('locked');$('opts').classList.add('locked');
 const q=itemOf(ref),err=q.k==='err',ci=err?q.a:opts.findIndex(o=>!o[1]),ok=k===ci;
 const mark=(j,c)=>box.querySelectorAll(`[data-k="${j}"]`).forEach(b=>b.classList.add(c));
 mark(ci,'good');
 const hero=$('f-hero'),foe=$('f-foe'),fixText=err?`Sửa phần ${'ABCD'[ci]}: <b>${esc(q.fix)}</b>. ${esc(q.ok)}`:'';
 let fb='';
 if(ok){
  B.combo++;B.right++;let roar=B.combo%3===0;
  let gain=10+(roar?5:0)+(B.mode==='review'?5:0);S.xp+=gain;
  const dmg=B.mode==='boss'?1:(roar?2:1);B.hp=Math.max(0,B.hp-dmg);
  anim(hero,'lunge');setTimeout(()=>anim(foe,'hit'),160);
  if(roar){sfx.roar();const r=document.createElement('div');r.className='roar';r.textContent='HỔ GẦM!';$('arena').appendChild(r);setTimeout(()=>r.remove(),900)}else sfx.hit();
  if(B.mode==='review'){codesOf(ref).forEach(c=>{if(S.codes[c]>0)S.codes[c]--});S.missed=S.missed.filter(x=>x!==refKey(ref))}
  fb=`<div class="verdict ok">${PRAISE[Math.random()*PRAISE.length|0]} +${gain} ⭐${roar?' · Hổ Gầm!':''}</div><div>${err?fixText:esc(q.ok)}</div>`;
 }else{
  mark(k,'bad');B.combo=0;B.wrong++;
  const code=ref[0]+'.'+(err?q.c:opts[k][1]),C=codeInfo(code);
  S.codes[code]=(S.codes[code]||0)+1;B.errs[code]=(B.errs[code]||0)+1;if(!S.missed.includes(refKey(ref)))S.missed.push(refKey(ref));
  if(B.mode!=='boss')B.hp=Math.min(B.hpMax,B.hp+1);
  sfx.bad();anim(foe,'heal');anim($('qc'),'shake');
  fb=`<div class="verdict no">Trượt rồi! ${B.mode==='boss'?'Trùm né được đòn.':'Quái hồi máu.'}</div>
   <div><span class="code">${code}</span><b>${esc(C.e[0])}</b>${err?`: phần ${'ABCD'[k]} không sai.`:`: ${esc(opts[k][2])}`}</div>
   <div>${err?fixText:`Đáp án đúng: <b>${esc(opts[ci][0])}</b>. ${esc(q.ok)}`}</div>`;
 }
 save();drawHud();
 const last=B.i===B.list.length-1;
 $('fbx').innerHTML=`<div class="fb">${px('elder')}<div class="bubble">${fb}</div></div><div class="nextrow"><button class="btn full" id="nx">${last?'Xem kết quả':'Câu tiếp'}</button></div>`;
 $('nx').onclick=()=>{if(last)endBattle();else{B.i++;askQ()}};
 $('nx').focus({preventScroll:true});
 $('fbx').scrollIntoView({block:'nearest',behavior:'smooth'});
}
function anim(el,c){if(!el)return;el.classList.remove(c);void el.offsetWidth;el.classList.add(c);setTimeout(()=>el.classList.remove(c),500)}
function codesOf(ref){const q=itemOf(ref);return q.k==='err'?[ref[0]+'.'+q.c]:[...new Set(q.o.map(o=>o[1]).filter(Boolean))].map(c=>ref[0]+'.'+c)}
function bumpStreak(){const d=new Date(),t=d.toISOString().slice(0,10),y=new Date(d-864e5).toISOString().slice(0,10);if(S.streak.last===t)return;S.streak.n=S.streak.last===y?S.streak.n+1:1;S.streak.last=t}
function endBattle(){
 bumpStreak();save();
 const L=LEVELS[LV-1];
 if(B.mode==='practice'){
  LASTP={n:LV,right:B.right,total:B.list.length,errs:B.errs};
  $('b-body').innerHTML=`<div class="phase">${px(L.sprBoss||L.spr)}<h2>${esc(L.boss)} xuất hiện!</h2><p>Em vồ trúng ${B.right}/${B.list.length} đòn. Quái nhỏ bỏ chạy và gọi trùm tới. Hạ trùm: cần đúng 4 trên 5 câu.</p><button class="btn full" id="go-boss">Đánh trùm</button><button class="btn ghost full" id="re-lesson">Xem lại chiêu</button></div>`;
  $('go-boss').onclick=()=>startBattle('boss');
  $('re-lesson').onclick=()=>openLevel(LV);
  return;
 }
 if(B.mode==='review'){
  const r=B.right,t=B.list.length;
  $('b-body').innerHTML=`<div class="phase">${px('cub')}<h2>${r===t?'Đuổi sạch quái!':'Quái còn bám!'}</h2><p>Em đúng ${r}/${t} câu. ${weakTotal()?'Quái vẫn còn trong Sổ săn quái, mai đánh tiếp nhé.':'Sổ săn quái đã sạch. Giỏi lắm!'}</p><button class="btn full" id="bk">Về bản đồ</button></div>`;
  $('bk').onclick=()=>show('map');return;
 }
 /* boss */
 if(B.right<4){
  sfx.bad();
  $('b-body').innerHTML=`<div class="phase">${px(L.sprBoss||L.spr)}<h2>${esc(L.boss)} còn sức!</h2><p>Em đúng ${B.right}/5, cần 4/5 để thắng. Ông Hổ khuyên xem lại chiêu rồi đánh lại.</p><button class="btn full" id="rb">Đánh lại trùm</button><button class="btn ghost full" id="rl">Xem lại chiêu</button></div>`;
  $('rb').onclick=()=>startBattle('boss');$('rl').onclick=()=>openLevel(LV);
  return;
 }
 sfx.win();
 const first=!S.cleared.includes(LV);
 if(first){S.cleared.push(LV);if(!S.cards.includes(LV))S.cards.push(LV);S.xp+=50}
 S.best[LV]={practice:LASTP&&LASTP.n===LV?LASTP.right:null,boss:B.right,date:new Date().toISOString().slice(0,10)};
 save();renderReward(first);
}

/* ================= REWARD ================= */
function cardArt(n){
 const L=LEVELS[n-1],[sky,far,near,ground]=L.pal;
 const inner=px(L.spr).replace(/<svg[^>]*>|<\/svg>/g,'');
 const scene=L.scene==='forest'?`<g>${[18,52,90,230,262,294].map((x,i)=>`<rect x="${x}" y="${40+(i%3)*6}" width="6" height="${60-(i%3)*6}" fill="#6B4E32"/><ellipse cx="${x+3}" cy="${38+(i%3)*6}" rx="20" ry="16" fill="${near}"/>`).join('')}</g>`
  :L.scene==='lake'?`<path d="M0 90 L50 34 L96 72 L150 40 L210 76 L262 30 L320 86 V110 H0Z" fill="${far}"/><ellipse cx="160" cy="122" rx="150" ry="24" fill="${near}"/><path d="M60 118h50M190 126h60M130 134h40" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>`
  :`<path d="M0 104 L60 58 L110 90 L180 ${L.peak||30} L250 84 L320 60 V110 H0Z" fill="${far}"/><path d="M0 112 L80 80 L150 106 L230 78 L320 108 V120 H0Z" fill="${near}"/>${L.scene==='wells'?[40,96,152,208,264].map(x=>`<ellipse cx="${x+8}" cy="124" rx="15" ry="6" fill="#93A1A3"/><ellipse cx="${x+8}" cy="123" rx="10" ry="3.5" fill="#2F5F8A"/>`).join(''):''}`;
 return `<svg class="art" viewBox="0 0 320 150" aria-hidden="true"><rect width="320" height="150" fill="${sky}"/><rect y="104" width="320" height="46" fill="${ground}"/>${scene}<g transform="translate(126,58) scale(4.6)">${inner}</g></svg>`;
}
const errText=()=>{const o={};[LASTP&&LASTP.n===LV?LASTP.errs:{},B.errs].forEach(e=>Object.entries(e).forEach(([k,v])=>o[k]=(o[k]||0)+v));return Object.entries(o).map(([k,v])=>k+':'+v).join(',')||'không'};
function renderReward(first){
 const n=LV,L=LEVELS[n-1],si=stageIdx(),nextAt=STAGES[si+1]?STAGES[si+1].at:null,left=nextAt!=null?nextAt-S.cleared.length:0;
 const pr=LASTP&&LASTP.n===n?LASTP.right:'-';
 const top=Object.entries(S.codes).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]).slice(0,2);
 const nx=n<10&&!S.cleared.includes(n+1)?n+1:null;
 $('s-reward').innerHTML=`<div class="reward">
  <div class="win">${px('cub').replace('class="px"','class="px" style="width:96px;height:96px"')}<div class="lbl">Màn ${n} · ${esc(L.n)}</div><h2>Hạ ${esc(L.boss)}!</h2>
   <span class="chip">${first?'+50 ⭐ thưởng qua màn':'Đã qua màn này trước đó'}</span></div>
  <div class="stats"><div class="st"><b>${pr}/10</b><small>Luyện tập</small></div><div class="st"><b>${B.right}/5</b><small>Trùm màn</small></div><div class="st"><b>${S.xp}</b><small>Tổng ⭐</small></div></div>
  <div class="box"><h3>⚔️ Luyện sâu chiêu này</h3><p>Sang Chuỗi thử thách để luyện đúng phần ngữ pháp vừa học.</p>${L.ai.map(i=>CHAIN[i-1]?`<button class="btn ghost full" data-ai="${i-1}">Ải ${String(i).padStart(2,'0')} · ${esc(CHAIN[i-1].n)}</button>`:'').join('')}</div>
  ${first?`<div class="lbl">Em nhận được thẻ địa danh</div>`:''}
  ${cardHTML(n)}
  <div class="box"><h3>🐯 ${STAGES[si].n}</h3><p>${left>0?`Qua thêm ${left} màn nữa để tiến hóa thành <b>${STAGES[si+1].n}</b>.`:'Em đã tiến hóa tới bậc cao nhất!'}</p></div>
  <div class="box"><h3>📖 Lỗi còn bám theo em</h3><p>${top.length?top.map(([c,v])=>`<span class="code">${c}</span>${esc(codeInfo(c).e[0])} (${v} lần)`).join('<br>')+'<br>Vào <b>Quái quay lại</b> để đánh 5 câu dành riêng cho em.':'Không lỗi nào bám theo. Tuyệt vời!'}</p></div>
  <p class="sendst" id="sendst">${sendNote()}</p>
  ${nx?`<button class="btn full" id="rw-next">Màn tiếp: ${esc(LEVELS[nx-1].n)}</button>`:''}
  <button class="btn ${nx?'ghost':''} full" id="rw-map">Về bản đồ</button>
 </div>`;
 $('s-reward').querySelectorAll('[data-ai]').forEach(b=>b.onclick=()=>chIntro(+b.dataset.ai));
 if(nx)$('rw-next').onclick=()=>openLevel(nx);
 $('rw-map').onclick=()=>show('map');
 const et=errText();
 report({che_do:'Màn '+n,nhom:'M'+n,diem:B.right,tong:5,chi_tiet:`${L.n} · luyện ${pr}/10 · trùm ${B.right}/5 · lỗi ${et}`,ma:`TSGQ|${S.name}|M${n}|L${pr}/10|T${B.right}/5|${et}|XP${S.xp}`});
 show('reward');
}
function cardHTML(n){
 const L=LEVELS[n-1];
 return `<div class="pcard">${cardArt(n)}<div class="body"><div class="no">THẺ ${String(n).padStart(2,'0')} / 10 · AN GIANG IN ENGLISH</div><h3>${esc(L.en[0])}</h3>
  <p>${L.en[1]}</p><p class="vi">${esc(L.en[2])}</p></div></div>`;
}

/* ================= BOOK / REVIEW / CARDS ================= */
function weakTotal(){return Object.values(S.codes).reduce((a,b)=>a+(b>0?b:0),0)}
function renderBook(){
 const all=Object.entries(S.codes).filter(([,v])=>v>0);
 $('book-list').innerHTML=all.length?LEVELS.map((L,k)=>{const rows=all.filter(([c])=>+c.split('.')[0]===k+1).sort((a,b)=>b[1]-a[1]);
  return rows.length?`<div class="lbl" style="margin-top:6px">Màn ${k+1} · ${esc(L.n)}</div>`+rows.map(([c,v])=>{const e=codeInfo(c).e;return `<div class="mrow">${px(L.spr)}<div><b><span class="code">${c}</span>${esc(e[0])}</b><small>${esc(e[1])} → ${esc(e[2])}</small></div><span class="n">${v}</span></div>`}).join(''):''}).join('')
  :`<div class="box"><h3>Sổ đang sạch</h3><p>Chưa có lỗi nào bám theo em. Vào một màn trên bản đồ để săn quái nhé.</p></div>`;
 $('book-review').disabled=!weakTotal();$('book-review').style.opacity=weakTotal()?1:.5;
}
function startReview(){
 if(!weakTotal()){toast('Chưa có quái nào bám theo em. Vào một màn trên bản đồ để săn quái nhé!');return}
 const score=r=>codesOf(r).reduce((a,c)=>a+(S.codes[c]||0),0)+(S.missed.includes(refKey(r))?5:0);
 const pick=[];MAPS.forEach((M,m)=>{if(M)M.q.forEach((_,i)=>{const r=[m+1,i],sc=score(r);if(sc>0)pick.push([sc,r])})});
 startBattle('review',shuffle(pick.sort((a,b)=>b[0]-a[0]).slice(0,5).map(x=>x[1])));
}
function renderCards(){
 $('card-grid').innerHTML=LEVELS.map((L,k)=>{const n=k+1,got=S.cards.includes(n);return got?`<button class="slot got" data-c="${n}"><span class="n">THẺ ${String(n).padStart(2,'0')}</span><b>${L.n}</b><small>Chạm để xem</small></button>`:`<div class="slot"><span class="n">THẺ ${String(n).padStart(2,'0')}</span><b>${L.n}</b><small>🔒 Hạ quái màn ${n} để nhận</small></div>`}).join('');
 $('card-view').innerHTML='';
 $('card-grid').querySelectorAll('.got').forEach(b=>b.onclick=()=>{$('card-view').innerHTML=cardHTML(+b.dataset.c);$('card-view').scrollIntoView({behavior:'smooth',block:'start'})});
}

/* ================= CHUỖI THỬ THÁCH: 15 ẢI ================= */
/* Mỗi câu: [đề, giải thích khi đúng, đáp án đúng, sai 1, phản hồi 1, sai 2, phản hồi 2, sai 3, phản hồi 3] */
const TIERS={
 b:{n:'Cơ bản',c:'var(--bronze)',t:30,foe:'Cò Gác Ải'},
 m:{n:'Trung cấp',c:'var(--silver)',t:40,foe:'Cò Gác Ải'},
 a:{n:'Cao cấp',c:'var(--gold)',t:45,foe:'Cò Chúa Gác Ải'}
};
const CHAIN=D.chain;

/* ---------- engine ---------- */
let CH=null,chTimer=null;
function chState(){S.chain=S.chain||{};return S.chain}
function chOpen(i){return true} /* Lu chọn mở sẵn cả 15 ải */
function stars(n){return '★'.repeat(n)+'☆'.repeat(3-n)}
function renderChain(){
 const st=chState(),done=CHAIN.filter((_,i)=>st[i]&&st[i].done).length;
 $('ch-count').textContent=done+'/15';
 $('ch-list').innerHTML=['b','m','a'].map(t=>{
  const T=TIERS[t],idx=CHAIN.map((c,i)=>c.t===t?i:-1).filter(i=>i>=0),got=idx.filter(i=>st[i]&&st[i].done).length;
  return `<div class="tier" style="--tc:${T.c}"><div class="tierhead"><span class="medal${got===5?' won':''}">${got===5?'🏅':got+'/5'}</span><div><b>${T.n}</b><small>${T.t} giây mỗi câu · 3 mạng · ${got===5?'Đã nhận huy chương':'Qua đủ 5 ải để nhận huy chương'}</small></div></div>
  ${idx.map(i=>{const c=CHAIN[i],s=st[i],open=chOpen(i),ok=s&&s.done;
   return `<button class="crow ${ok?'ok':open?'open':'lock'}" data-ch="${i}"><span class="cn">${String(i+1).padStart(2,'0')}</span><span class="cname"><b>${esc(c.n)}</b><small>${ok?'Kỷ lục '+s.best+'/6':open?'Sẵn sàng':'Qua ải '+String(i).padStart(2,'0')+' để mở'}</small></span><span class="cst">${ok?stars(s.stars):open?'▶':'🔒'}</span></button>`}).join('')}</div>`}).join('');
 $('ch-list').querySelectorAll('.crow').forEach(b=>b.onclick=()=>{const i=+b.dataset.ch;if(!chOpen(i)){toast('Qua ải trước để mở ải này nhé.');return}chIntro(i)});
 $('va-sub').textContent=`${pbWins()} trùm đã hạ · 15 câu hỗn hợp mỗi phó bản · có bảng xếp hạng.`;
 {const eo=exOpen();$('ex-open').classList.toggle('lock',!eo);$('ex-ic').textContent=eo?(S.ex&&S.ex.wings?'🪽':'🔥'):'🔒';
  $('ex-sub').textContent=!eo?'15 câu dạng đề thi, khó dần. '+exNeedText()+' khóa.':S.ex&&S.ex.best!=null?`Kỷ lục ${S.ex.best}/15${S.ex.wings?' · đã có Đôi cánh':''}. Đúng 12/15 để nhận Đôi cánh Núi Cấm.`:'Đã mở! 15 câu dạng đề thi. Đúng 12/15 để nhận Đôi cánh Núi Cấm.'}
}
function chIntro(i){
 const c=CHAIN[i],T=TIERS[c.t];
 $('ch-play').innerHTML=`<div class="screenhead"><button class="iconbtn" id="chb" aria-label="Về chuỗi thử thách">←</button><div><div class="lbl">Ải ${String(i+1).padStart(2,'0')} · ${T.n}</div><h2>${esc(c.n)}</h2></div></div>
  <div class="teach">${px('elder')}<div class="bubble">Bí kíp ải này. Đọc kỹ rồi vào trận: <b>6 câu</b>, mỗi câu <b>${T.t} giây</b>, em có <b>3 mạng</b>.</div></div>
  <div class="scroll" style="--tc:${T.c}"><h3 style="color:var(--tc)">Bí kíp</h3>${c.r.map(x=>`<div class="tip2">${x}</div>`).join('')}<div class="egl">Ví dụ: ${c.eg}</div></div>
  <div class="nextrow"><button class="btn full" id="chgo">Vào ải</button></div>`;
 $('chb').onclick=()=>show('chain');$('chgo').onclick=()=>chStart(i);
 show('chal');
}
function chStart(i){
 const c=CHAIN[i];
 CH={i,qs:shuffle(c.q),k:0,lives:3,right:0,miss:[],t0:Date.now()};
 chAsk();
}
function chArena(){
 const c=CHAIN[CH.i],T=TIERS[c.t],tint={b:{w:'#E3A46B'},m:{w:'#C9D3DA'},a:{w:'#F2C14E',y:'#FFF7EA'}}[c.t];
 return `<div class="arena" id="charena"><div class="stars"></div><div class="ground"></div>
  <div class="combo">Ải ${String(CH.i+1).padStart(2,'0')}</div>
  <div class="hpw"><b>${T.foe}</b><div class="hearts">${'❤️'.repeat(CH.lives)}${'🖤'.repeat(3-CH.lives)}</div></div>
  <div class="fighter hero" id="ch-hero">${px('cub')}</div><div class="fighter foe big" id="ch-foe">${px(c.t==='a'?'boss':'stork',false,tint)}</div></div>`;
}
function chAsk(){
 clearInterval(chTimer);
 const c=CHAIN[CH.i],T=TIERS[c.t],q=CH.qs[CH.k];
 const opts=shuffle([[q[2],''],[q[3],q[4]],[q[5],q[6]],[q[7],q[8]]]);
 const text=esc(q[0]).replace(/___/g,'<span class="blank">?</span>');
 $('ch-play').innerHTML=`<div class="screenhead"><button class="iconbtn" id="chb" aria-label="Bỏ ải">←</button><div><div class="lbl">${T.n}</div><h2>${esc(c.n)}</h2></div></div>${chArena()}
  <div class="progress"><span>Câu ${CH.k+1}/6</span><span id="ch-sec">${T.t}s</span></div>
  <div class="timebar"><i id="ch-tb"></i></div>
  <div class="qcard" id="chq"><p class="qtext">${text}</p><div class="opts" id="chopts">${opts.map((o,k)=>`<button class="opt" data-k="${k}"><span class="k">${'ABCD'[k]}</span><span>${esc(o[0])}</span></button>`).join('')}</div><div id="chfb"></div></div>`;
 $('chb').onclick=()=>{clearInterval(chTimer);show('chain')};
 $('chopts').querySelectorAll('.opt').forEach(b=>b.onclick=()=>chAnswer(opts,+b.dataset.k));
 const end=Date.now()+T.t*1000;
 chTimer=setInterval(()=>{const left=Math.max(0,end-Date.now());const tb=$('ch-tb');if(!tb){clearInterval(chTimer);return}
  tb.style.width=(left/(T.t*1000)*100)+'%';tb.classList.toggle('low',left<8000);$('ch-sec').textContent=Math.ceil(left/1000)+'s';
  if(left<=0){clearInterval(chTimer);chAnswer(opts,-1)}},200);
}
function chAnswer(opts,k){
 const box=$('chopts');if(!box||box.classList.contains('locked'))return;box.classList.add('locked');clearInterval(chTimer);
 const q=CH.qs[CH.k],btns=box.querySelectorAll('.opt'),ci=opts.findIndex(o=>o[1]==='');
 btns[ci].classList.add('good');
 const ok=k>=0&&opts[k][1]==='';let fb;
 if(ok){CH.right++;S.xp+=15;sfx.hit();anim($('ch-hero'),'lunge');setTimeout(()=>anim($('ch-foe'),'hit'),160);
  fb=`<div class="verdict ok">${PRAISE[Math.random()*PRAISE.length|0]} +15 ⭐</div><div>${esc(q[1])}</div>`}
 else{CH.lives--;CH.miss.push(q[0]);sfx.bad();anim($('chq'),'shake');anim($('ch-foe'),'heal');
  if(k>=0)btns[k].classList.add('bad');
  fb=`<div class="verdict no">${k<0?'Hết giờ!':'Trúng bẫy rồi!'} Mất 1 mạng.</div>${k>=0?`<div>${esc(opts[k][1])}</div>`:''}<div>Đáp án đúng: <b>${esc(opts[ci][0])}</b>. ${esc(q[1])}</div>`}
 save();
 const hearts=document.querySelector('#charena .hearts');if(hearts)hearts.textContent='❤️'.repeat(CH.lives)+'🖤'.repeat(3-CH.lives);
 const over=CH.lives<=0,last=CH.k===5;
 $('chfb').innerHTML=`<div class="fb">${px('elder')}<div class="bubble">${fb}</div></div><div class="nextrow"><button class="btn full" id="chnx">${over||last?'Xem kết quả':'Câu tiếp'}</button></div>`;
 $('chnx').onclick=()=>{if(over||last)chEnd();else{CH.k++;chAsk()}};
 $('chfb').scrollIntoView({block:'nearest',behavior:'smooth'});
}
function chEnd(){
 const c=CHAIN[CH.i],T=TIERS[c.t],st=chState(),win=CH.lives>0,miss=3-CH.lives,sec=Math.round((Date.now()-CH.t0)/1000);
 const nstar=win?(miss===0?3:miss===1?2:1):0;bumpStreak();
 let first=false,medal=false;
 if(win){const prev=st[CH.i]||{};first=!prev.done;st[CH.i]={done:true,best:Math.max(prev.best||0,CH.right),stars:Math.max(prev.stars||0,nstar)};
  if(first){S.xp+=30;medal=CHAIN.every((x,j)=>x.t!==c.t||(st[j]&&st[j].done))}sfx.win()}else sfx.bad();
 save();
 const code=`TSGQ|${S.name}|TT${String(CH.i+1).padStart(2,'0')}|${CH.right}/6|${nstar}sao|${sec}s`;
 const nxt=CH.i+1<CHAIN.length?CH.i+1:null;
 $('ch-play').innerHTML=`<div class="phase">${px(win?'cub':c.t==='a'?'boss':'stork')}
  <div class="lbl">Ải ${String(CH.i+1).padStart(2,'0')} · ${esc(c.n)}</div>
  <h2>${win?'Qua ải!':'Ải chưa phá được'}</h2>
  ${win?`<div class="bigstars" style="color:${T.c}">${stars(nstar)}</div>`:''}
  <p>Em đúng ${CH.right}/6 câu trong ${sec} giây.${win?(first?' +30 ⭐ thưởng qua ải.':''):' Hết 3 mạng. Đọc lại bí kíp rồi thử lại nhé.'}</p>
  ${medal?`<div class="medalwin" style="--tc:${T.c}">🏅 Huy chương ${T.n} · hoàn thành 5 ải</div>`:''}
  </div>
  ${CH.miss.length?`<div class="box"><h3>Câu cần xem lại</h3><p>${CH.miss.map(m=>esc(m)).join('<br>')}</p></div>`:''}
  <p class="sendst" id="sendst">${sendNote()}</p>
  <div class="homecta">${win&&nxt!==null?`<button class="btn full" id="chn">Ải tiếp: ${esc(CHAIN[nxt].n)}</button>`:''}<button class="btn ${win&&nxt!==null?'ghost':''} full" id="chr">${win?'Chơi lại để lấy 3 sao':'Thử lại'}</button><button class="btn ghost full" id="chl">Về chuỗi thử thách</button></div>`;
 if($('chn'))$('chn').onclick=()=>chIntro(nxt);
 $('chr').onclick=()=>chIntro(CH.i);
 report({che_do:'Thử thách',nhom:'A'+String(CH.i+1).padStart(2,'0'),diem:CH.right,tong:6,chi_tiet:(win?nstar+' sao':'thua · hết mạng')+' · '+c.n,thoi_gian:sec,ma:code});$('chl').onclick=()=>show('chain');
 window.scrollTo(0,0);
}
$('d-chain').onclick=()=>show('chain');

/* ================= VƯỢT ẢI: 15 CÂU, MỖI ẢI 1 CÂU ================= */
let VA=null;
function vaStart(){
 VA={qs:CHAIN.map((c,i)=>({i,q:c.q[Math.random()*c.q.length|0]})),k:0,right:0,wrong:[],t0:Date.now()};
 vaAsk();
}
function vaAsk(){
 clearInterval(chTimer);
 const it=VA.qs[VA.k],c=CHAIN[it.i],T=TIERS[c.t],q=it.q;
 const opts=shuffle([[q[2],''],[q[3],q[4]],[q[5],q[6]],[q[7],q[8]]]);
 const text=esc(q[0]).replace(/___/g,'<span class="blank">?</span>');
 $('ch-play').innerHTML=`<div class="screenhead"><button class="iconbtn" id="vab" aria-label="Bỏ lượt vượt ải">←</button><div><div class="lbl">Vượt ải · ${T.n}</div><h2>Câu ${VA.k+1}/15</h2></div></div>
  <div class="vatrack">${VA.qs.map((x,j)=>`<i class="${j<VA.k?(VA.wrong.includes(x.i)?'x':'v'):j===VA.k?'now':''}" style="--tc:${TIERS[CHAIN[x.i].t].c}"></i>`).join('')}</div>
  <div class="progress"><span>Ải ${String(it.i+1).padStart(2,'0')} · ${esc(c.n)}</span><span id="ch-sec">${T.t}s</span></div>
  <div class="timebar"><i id="ch-tb"></i></div>
  <div class="qcard" id="vaq"><p class="qtext">${text}</p><div class="opts" id="vaopts">${opts.map((o,k)=>`<button class="opt" data-k="${k}"><span class="k">${'ABCD'[k]}</span><span>${esc(o[0])}</span></button>`).join('')}</div><div id="vafb"></div></div>`;
 $('vab').onclick=()=>{clearInterval(chTimer);show('chain')};
 $('vaopts').querySelectorAll('.opt').forEach(b=>b.onclick=()=>vaAnswer(opts,+b.dataset.k));
 const end=Date.now()+T.t*1000;
 chTimer=setInterval(()=>{const left=Math.max(0,end-Date.now());const tb=$('ch-tb');if(!tb){clearInterval(chTimer);return}
  tb.style.width=(left/(T.t*1000)*100)+'%';tb.classList.toggle('low',left<8000);$('ch-sec').textContent=Math.ceil(left/1000)+'s';
  if(left<=0){clearInterval(chTimer);vaAnswer(opts,-1)}},200);
 window.scrollTo(0,0);
}
function vaAnswer(opts,k){
 const box=$('vaopts');if(!box||box.classList.contains('locked'))return;box.classList.add('locked');clearInterval(chTimer);
 const it=VA.qs[VA.k],q=it.q,btns=box.querySelectorAll('.opt'),ci=opts.findIndex(o=>o[1]==='');
 btns[ci].classList.add('good');
 const ok=k>=0&&opts[k][1]==='';let fb;
 if(ok){VA.right++;S.xp+=10;sfx.hit();fb=`<div class="verdict ok">Qua ải! +10 ⭐</div><div>${esc(q[1])}</div>`}
 else{VA.wrong.push(it.i);sfx.bad();anim($('vaq'),'shake');if(k>=0)btns[k].classList.add('bad');
  fb=`<div class="verdict no">${k<0?'Hết giờ!':'Chưa qua ải này.'}</div>${k>=0?`<div>${esc(opts[k][1])}</div>`:''}<div>Đáp án đúng: <b>${esc(opts[ci][0])}</b>. ${esc(q[1])}</div>`}
 save();
 const last=VA.k===14;
 $('vafb').innerHTML=`<div class="fb">${px('elder')}<div class="bubble">${fb}</div></div><div class="nextrow"><button class="btn full" id="vanx">${last?'Xem kết quả':'Câu tiếp'}</button></div>`;
 $('vanx').onclick=()=>{if(last)vaEnd();else{VA.k++;vaAsk()}};
 $('vafb').scrollIntoView({block:'nearest',behavior:'smooth'});
}
function vaEnd(){
 const sec=Math.round((Date.now()-VA.t0)/1000),r=VA.right,win=r>=10;
 const prev=S.va||{};S.va={best:Math.max(prev.best||0,r),last:r,wrong:VA.wrong.slice(),date:new Date().toLocaleDateString('vi-VN')};
 if(win&&!prev.passed){S.xp+=50;S.va.passed=true}else if(prev.passed)S.va.passed=true;
 bumpStreak();save();win?sfx.win():sfx.bad();
 const rank=r===15?'Hổ Có Cánh':r>=13?'Chúa Sơn Lâm':r>=10?'Hổ Chiến':r>=7?'Hổ Săn':'Hổ Con';
 const tierRows=['b','m','a'].map(t=>{const T=TIERS[t],ids=CHAIN.map((c,i)=>c.t===t?i:-1).filter(i=>i>=0),got=ids.filter(i=>!VA.wrong.includes(i)).length;
  return `<div class="vrow" style="--tc:${T.c}"><span>${T.n}</span><div class="vbar"><i style="width:${got/5*100}%"></i></div><b>${got}/5</b></div>`}).join('');
 const weak=VA.wrong.map(i=>`<button class="crow open weak" data-ch="${i}" style="--tc:${TIERS[CHAIN[i].t].c}"><span class="cn">${String(i+1).padStart(2,'0')}</span><span class="cname"><b>${esc(CHAIN[i].n)}</b><small>Luyện lại ải này</small></span><span class="cst">▶</span></button>`).join('');
 const code=`TSGQ|${S.name}|VA|${r}/15|sai:${VA.wrong.map(i=>String(i+1).padStart(2,'0')).join(',')||'0'}|${sec}s`;
 $('ch-play').innerHTML=`<div class="phase">${px(win?'cub':'stork')}
  <div class="lbl">Vượt ải · 15 câu · ${sec} giây</div>
  <h2>${win?'Vượt ải thành công!':'Chưa vượt được ải'}</h2>
  <div class="vascore">${r}<small>/15</small></div>
  <p>Sức mạnh hiện tại: <b>${rank}</b>. ${win?(prev.passed?'':'+50 ⭐ thưởng lần đầu vượt ải. '):'Cần đúng 10/15 để vượt ải. '}Kỷ lục: ${S.va.best}/15.</p></div>
  <div class="box"><h3>Kết quả theo bậc</h3>${tierRows}</div>
  ${weak?`<div class="box"><h3>Điểm ngữ pháp cần luyện</h3><p>Ông Hổ đề nghị em luyện lại các ải này.</p>${weak}</div>`:'<div class="box"><h3>Trọn vẹn 15/15</h3><p>Không sai điểm ngữ pháp nào. Như hổ thêm cánh!</p></div>'}
  <p class="sendst" id="sendst">${sendNote()}</p>
  <div class="homecta"><button class="btn full" id="var">Vượt ải lần nữa</button><button class="btn ghost full" id="val">Về chuỗi thử thách</button></div>`;
 $('ch-play').querySelectorAll('.weak').forEach(b=>b.onclick=()=>{const i=+b.dataset.ch;if(!chOpen(i)){toast('Ải này chưa mở. Qua các ải trước trong Chuỗi thử thách nhé.');return}chIntro(i)});
 $('var').onclick=vaIntro;
 report({che_do:'Vượt ải',nhom:'VA',diem:r,tong:15,chi_tiet:'Sai ải: '+(VA.wrong.map(i=>String(i+1).padStart(2,'0')).join(', ')||'không'),thoi_gian:sec,ma:code});$('val').onclick=()=>show('chain');
 window.scrollTo(0,0);
}
function vaIntro(){
 const v=S.va||{};
 $('ch-play').innerHTML=`<div class="screenhead"><button class="iconbtn" id="vab" aria-label="Về chuỗi thử thách">←</button><div><div class="lbl">15 câu · 15 điểm ngữ pháp</div><h2>Vượt ải</h2></div></div>
  <div class="teach">${px('elder')}<div class="bubble">Mỗi ải ra <b>1 câu</b>, từ Cơ bản lên Cao cấp. Không mất mạng, nhưng có đồng hồ. Đúng <b>10/15</b> là vượt ải. Ta sẽ chỉ cho em điểm ngữ pháp nào còn yếu.</div></div>
  <div class="box"><h3>Luật chơi</h3><p>Câu 1–5: Cơ bản, 30 giây/câu<br>Câu 6–10: Trung cấp, 40 giây/câu<br>Câu 11–15: Cao cấp, 45 giây/câu<br>Mỗi lượt chơi ra câu khác nhau.</p></div>
  ${v.best!=null?`<div class="box"><h3>Lần trước</h3><p>Lần gần nhất ${v.last}/15 · kỷ lục ${v.best}/15${v.passed?' · đã vượt ải':''}</p></div>`:''}
  <div class="nextrow"><button class="btn full" id="vago">Bắt đầu vượt ải</button></div>`;
 $('vab').onclick=()=>show('chain');$('vago').onclick=vaStart;
 show('chal');
}
$('va-open').onclick=()=>show('pb');

/* ================= VÒNG EXTRA · THỬ LỬA NÚI CẤM ================= */
const EXP=['Chọn đáp án đúng','Tìm lỗi sai','Chọn câu gần nghĩa nhất'];
const EXB=D.ex;
const EXT=60;
let EXS=null;
function exOpen(){return true} /* Lu chọn mở sẵn Đại chiến */
function exPart(k){return k<5?0:k<10?1:2}
function exIntro(){
 if(!exOpen()){toast(exNeedText()+' Đại chiến Vồ Bồ Hong nhé.');return}
 const e=S.ex||{};
 $('ch-play').innerHTML=`<div class="screenhead"><button class="iconbtn" id="exb" aria-label="Về chuỗi thử thách">←</button><div><div class="lbl">Trận cuối · dạng đề thi</div><h2>Đại chiến Vồ Bồ Hong</h2></div></div>
  <div class="teach">${px('elder')}<div class="bubble">Trận khó nhất trên núi Cấm. <b>15 câu mới</b>, mỗi câu trộn nhiều điểm ngữ pháp, khó dần tới câu cuối. Đúng <b>12/15</b> thì nhận <b>🪽 Đôi cánh Núi Cấm</b>.</div></div>
  <div class="box"><h3>Ba phần thi</h3><p>Câu 1–5: ${EXP[0]}<br>Câu 6–10: ${EXP[1]}, chạm vào phần gạch chân bị sai<br>Câu 11–15: ${EXP[2]}, cả 4 câu đều đúng ngữ pháp, phải xét nghĩa<br>${EXT} giây mỗi câu, không mất mạng.</p></div>
  ${e.best!=null?`<div class="box"><h3>Lần trước</h3><p>Lần gần nhất ${e.last}/15 · kỷ lục ${e.best}/15${e.wings?' · đã có Đôi cánh 🪽':''}</p></div>`:''}
  <div class="nextrow"><button class="btn full" id="exgo">Vào đại chiến</button></div>`;
 $('exb').onclick=()=>show('chain');$('exgo').onclick=exStart;
 show('chal');
}
function exStart(){EXS={list:[...shuffle(EXB.p1).slice(0,5),...shuffle(EXB.p2).slice(0,5),...shuffle(EXB.p3).slice(0,5)],k:0,right:0,wrong:[],t0:Date.now()};exAsk()}
function exAsk(){
 clearInterval(chTimer);
 const k=EXS.k,it=EXS.list[k],part=exPart(k);let body,opts=null;
 if(it.k==='mc'){
  opts=shuffle(it.o);
  const text=esc(it.q).replace(/___/g,'<span class="blank">?</span>');
  body=`<p class="qtext ${part===2?'long':''}">${text}</p>${part===2?'<div class="lbl" style="margin-top:8px">Chọn câu gần nghĩa nhất</div>':''}<div class="opts ${part===2?'longopts':''}" id="exopts">${opts.map((o,j)=>`<button class="opt" data-k="${j}"><span class="k">${'ABCD'[j]}</span><span>${esc(o[0])}</span></button>`).join('')}</div>`;
 }else{
  let n=0;
  const sent=it.p.map(x=>typeof x==='string'?esc(x):`<button class="seg" data-k="${n}">${esc(x[0])}<sup>${'ABCD'[n++]}</sup></button>`).join('');
  body=`<p class="qtext errline">${sent}</p><div class="lbl" style="margin-top:8px">Chạm vào phần sai, hoặc chọn chữ cái</div><div class="opts errpick" id="exopts">${[0,1,2,3].map(j=>`<button class="opt" data-k="${j}"><span>${'ABCD'[j]}</span></button>`).join('')}</div>`;
 }
 $('ch-play').innerHTML=`<div class="screenhead"><button class="iconbtn" id="exb" aria-label="Bỏ vòng extra">←</button><div><div class="lbl">Đại chiến Vồ Bồ Hong · Phần ${part+1}: ${EXP[part]}</div><h2>Câu ${k+1}/15</h2></div></div>
  <div class="vatrack">${EXS.list.map((_,j)=>`<i class="${j<k?(EXS.wrong.includes(j)?'x':'v'):j===k?'now':''}" style="--tc:${['var(--bronze)','var(--silver)','var(--gold)'][exPart(j)]}"></i>`).join('')}</div>
  <div class="progress"><span>${k>=10?'🔥 Câu phân loại':'Đại chiến Vồ Bồ Hong'}</span><span id="ch-sec">${EXT}s</span></div>
  <div class="timebar"><i id="ch-tb"></i></div>
  <div class="qcard" id="exq">${body}<div id="exfb"></div></div>`;
 $('exb').onclick=()=>{clearInterval(chTimer);show('chain')};
 $('exq').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>exAnswer(opts,+b.dataset.k));
 const end=Date.now()+EXT*1000;
 chTimer=setInterval(()=>{const left=Math.max(0,end-Date.now());const tb=$('ch-tb');if(!tb){clearInterval(chTimer);return}
  tb.style.width=(left/(EXT*1000)*100)+'%';tb.classList.toggle('low',left<10000);$('ch-sec').textContent=Math.ceil(left/1000)+'s';
  if(left<=0){clearInterval(chTimer);exAnswer(opts,-1)}},200);
 window.scrollTo(0,0);
}
function exAnswer(opts,pick){
 const q=$('exq');if(!q||q.classList.contains('locked'))return;q.classList.add('locked');clearInterval(chTimer);
 const it=EXS.list[EXS.k];let ok,fb,right;
 const mark=(j,c)=>q.querySelectorAll(`[data-k="${j}"]`).forEach(b=>b.classList.add(c));
 if(it.k==='mc'){
  const ci=opts.findIndex(o=>o[1]==='');ok=pick===ci;right=opts[ci][0];mark(ci,'good');if(!ok&&pick>=0)mark(pick,'bad');
  fb=ok?`<div class="verdict ok">Chuẩn! +20 ⭐</div><div>${esc(it.ok)}</div>`
   :`<div class="verdict no">${pick<0?'Hết giờ!':'Chưa đúng.'}</div>${pick>=0?`<div>${esc(opts[pick][1])}</div>`:''}<div>Đáp án đúng: <b>${esc(right)}</b>. ${esc(it.ok)}</div>`;
 }else{
  ok=pick===it.a;const L='ABCD'[it.a];mark(it.a,'good');if(!ok&&pick>=0)mark(pick,'bad');
  fb=ok?`<div class="verdict ok">Bắt lỗi chuẩn! +20 ⭐</div><div>Sửa: <b>${esc(it.fix)}</b>. ${esc(it.ok)}</div>`
   :`<div class="verdict no">${pick<0?'Hết giờ!':`Phần ${'ABCD'[pick]} không sai.`}</div><div>Lỗi nằm ở phần <b>${L}</b>, sửa thành <b>${esc(it.fix)}</b>. ${esc(it.ok)}</div>`;
 }
 if(ok){EXS.right++;S.xp+=20;sfx.hit()}else{EXS.wrong.push(EXS.k);sfx.bad();anim(q,'shake')}
 save();
 const last=EXS.k===14;
 $('exfb').innerHTML=`<div class="fb">${px('elder')}<div class="bubble">${fb}</div></div><div class="nextrow"><button class="btn full" id="exnx">${last?'Xem kết quả':'Câu tiếp'}</button></div>`;
 $('exnx').onclick=()=>{if(last)exEnd();else{EXS.k++;exAsk()}};
 $('exfb').scrollIntoView({block:'nearest',behavior:'smooth'});
}
function exEnd(){
 const sec=Math.round((Date.now()-EXS.t0)/1000),r=EXS.right,wings=r>=12,prev=S.ex||{};
 const firstWings=wings&&!prev.wings;
 S.ex={best:Math.max(prev.best||0,r),last:r,wrong:EXS.wrong.slice(),wings:!!(prev.wings||wings)};
 if(firstWings)S.xp+=100;bumpStreak();save();wings?sfx.win():sfx.bad();
 const rows=[0,1,2].map(p=>{const got=[0,1,2,3,4].filter(j=>!EXS.wrong.includes(p*5+j)).length;
  return `<div class="vrow" style="--tc:${['var(--bronze)','var(--silver)','var(--gold)'][p]}"><span>Phần ${p+1} · ${EXP[p]}</span><div class="vbar"><i style="width:${got/5*100}%"></i></div><b>${got}/5</b></div>`}).join('');
 const miss=EXS.wrong.map(j=>{const it=EXS.list[j];const ans=it.k==='mc'?it.o[0][0]:`Phần ${'ABCD'[it.a]} → ${it.fix}`;return `<div class="missrow"><b>Câu ${j+1}</b> · ${esc(ans)}</div>`}).join('');
 const code=`TSGQ|${S.name}|EX|${r}/15|sai:${EXS.wrong.map(j=>j+1).join(',')||'0'}|${sec}s`;
 $('ch-play').innerHTML=`<div class="phase">${wings?`<div class="wingwrap">${px('cub')}<span class="wing l">🪽</span><span class="wing r">🪽</span></div>`:px('stork')}
  <div class="lbl">Đại chiến Vồ Bồ Hong · ${sec} giây</div>
  <h2>${wings?'Như hổ thêm cánh!':'Chưa chinh phục được Vồ Bồ Hong'}</h2>
  <div class="vascore">${r}<small>/15</small></div>
  <p>${wings?(firstWings?'Em nhận <b>🪽 Đôi cánh Núi Cấm</b> và +100 ⭐. ':'Em vẫn giữ Đôi cánh Núi Cấm. '):'Cần đúng 12/15 để nhận Đôi cánh Núi Cấm. '}Kỷ lục: ${S.ex.best}/15.</p></div>
  <div class="box"><h3>Kết quả theo phần</h3>${rows}</div>
  ${miss?`<div class="box"><h3>Đáp án các câu em sai</h3>${miss}</div>`:''}
  <p class="sendst" id="sendst">${sendNote()}</p>
  <div class="homecta"><button class="btn full" id="exr">Đại chiến lần nữa</button><button class="btn ghost full" id="exl">Về chuỗi thử thách</button></div>`;
 $('exr').onclick=exIntro;
 report({che_do:'Đại chiến Vồ Bồ Hong',nhom:'EX',diem:r,tong:15,chi_tiet:(wings?'Đôi cánh · ':'')+'Sai câu: '+(EXS.wrong.map(j=>j+1).join(', ')||'không'),thoi_gian:sec,ma:code});$('exl').onclick=()=>show('chain');
 window.scrollTo(0,0);
}
$('ex-open').onclick=exIntro;
$('mg-chain').onclick=()=>show('chain');$('mg-va').onclick=()=>show('pb');$('mg-ex').onclick=exIntro;

/* ================= PHÓ BẢN ================= */
const PBS=[
 {k:'PB1',n:'Đồi Tức Dụp',boss:'Dơi Hang Tức Dụp',spr:'bat',d:'Hang đá trên đồi, nơi bầy dơi canh giữ lỗi ngữ pháp.'},
 {k:'PB2',n:'Cánh đồng thốt nốt',boss:'Bù Nhìn Thốt Nốt',spr:'scare',d:'Giữa hàng thốt nốt Tri Tôn, bù nhìn bày bẫy câu sai.'},
 {k:'PB3',n:'Chợ nổi Long Xuyên',boss:'Ghe Ma Chợ Nổi',spr:'ghost',d:'Lúc trời chưa sáng, chiếc ghe ma len giữa chợ nổi, chở đầy câu sai.'},
 {k:'PB4',n:'Búng Bình Thiên',boss:'Cá Lóc Khổng Lồ',spr:'fish',d:'Dưới mặt hồ Búng Bình Thiên, con cá lóc khổng lồ rình đớp lỗi ngữ pháp.'},
 {k:'PB5',n:'Núi Ba Thê – Óc Eo',boss:'Tượng Đá Óc Eo',spr:'statue',d:'Giữa cánh đồng Ba Thê, pho tượng đá Óc Eo ngàn năm tỉnh giấc, ra câu đố ngữ pháp cho ai dám tới gần.'},
 {k:'PB6',n:'Ngã ba sông Vàm Nao',boss:'Cá Sấu 5 Chân',spr:'croc',d:'Nơi hai dòng sông gặp nhau, con cá sấu năm chân trong truyền thuyết rình dưới xoáy nước Vàm Nao.'}
];
const PBT=120,PBHP=15,PBLIVES=5;
const WAVES=['Cơ bản','Trung cấp','Nâng cao'];
let PBR=null;
function pbState(){S.pb=S.pb||{};return S.pb}
function pbBuilt(i){return !!(D.pb&&D.pb[PBS[i].k])}
function pbOpen(i){return pbBuilt(i)}
function pbWins(){return PBS.filter(p=>pbState()[p.k]&&pbState()[p.k].win).length}
function pbNeed(){return Math.max(1,Math.min(3,PBS.filter((_,i)=>pbBuilt(i)).length))}
function exNeedText(){return `Thắng ${pbNeed()} phó bản để mở`}
function renderPB(){
 const st=pbState();
 $('pb-elder').innerHTML=px('elder');
 $('pb-count').textContent=pbWins()+'/'+PBS.filter((_,i)=>pbBuilt(i)).length;
 $('pb-list').innerHTML=PBS.map((p,i)=>{const s=st[p.k],built=pbBuilt(i),open=pbOpen(i);
  const status=!built?'Sắp mở':s&&s.win?`Đã hạ · kỷ lục ${s.best}/15 · ${stars(s.stars)}`:open?'Sẵn sàng':'Hạ phó bản trước để mở';
  return `<div class="pbcard ${!built?'soon':open?'open':'lock'} ${s&&s.win?'won':''}">
   <div class="pbart">${px(SPR[p.spr]?p.spr:'stork',false,built?null:{w:'#4A5A55',k:'#22302C',o:'#4A5A55',r:'#4A5A55',y:'#4A5A55'})}</div>
   <div class="pbinfo"><span class="lbl">Phó bản ${i+1}</span><b>${esc(p.n)}</b><small>Trùm: ${esc(p.boss)}</small><small class="pbst">${esc(status)}</small></div>
   <div class="pbbtns">${built?`<button class="btn ${open?'':'ghost'}" data-go="${i}">${open?'Vào':'🔒'}</button><button class="btn ghost" data-rank="${i}" aria-label="Bảng xếp hạng">🏆</button>`:''}</div></div>`}).join('');
 $('pb-list').querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const i=+b.dataset.go;if(!pbOpen(i)){toast(`Hạ ${PBS[i-1].n} trước để mở phó bản này.`);return}pbIntro(i)});
 $('pb-list').querySelectorAll('[data-rank]').forEach(b=>b.onclick=()=>pbRankScreen(+b.dataset.rank));
}
function pbIntro(i){
 const p=PBS[i],s=pbState()[p.k];
 $('ch-play').innerHTML=`<div class="screenhead"><button class="iconbtn" id="pbb" aria-label="Về danh sách phó bản">←</button><div><div class="lbl">Phó bản ${i+1}</div><h2>${esc(p.n)}</h2></div></div>
  <div class="pbhero">${px(SPR[p.spr]?p.spr:'stork')}<div><b>${esc(p.boss)}</b><p>${esc(p.d)}</p></div></div>
  <div class="box"><h3>Luật phó bản</h3><p>15 câu ngữ pháp hỗn hợp, khó dần qua 3 đợt:<br>Câu 1–5 · Cơ bản: chọn đáp án đúng<br>Câu 6–10 · Trung cấp: chọn đáp án hoặc tìm lỗi sai<br>Câu 11–15 · Nâng cao: chọn mệnh đề hoàn thành câu<br>${PBT} giây mỗi câu · em có ${PBLIVES} tim · trùm có ${PBHP} máu.<br>Trả lời đúng 3 câu liên tiếp tung <b>Hổ Gầm</b>, chém thêm 1 máu.</p></div>
  ${s&&s.best!=null?`<div class="box"><h3>Thành tích của em</h3><p>Kỷ lục ${s.best}/15${s.win?' · đã hạ trùm '+stars(s.stars):''}</p></div>`:''}
  <div class="box"><h3>🏆 Top 5 phó bản</h3><div id="pbtop"><p>Đang tải bảng xếp hạng…</p></div></div>
  <div class="nextrow"><button class="btn full" id="pbgo">Vào phó bản</button></div>`;
 $('pbb').onclick=()=>show('pb');$('pbgo').onclick=()=>pbStart(i);
 show('chal');loadRank(p.k,'pbtop',5);
}
function pbStart(i){
 const b=D.pb[PBS[i].k],nerr=2+(Math.random()<.5?1:0);
 const mid=shuffle([...shuffle(b.terr).slice(0,nerr),...shuffle(b.tmc).slice(0,5-nerr)]);
 PBR={i,list:[...shuffle(b.co).slice(0,5),...mid,...shuffle(b.cao).slice(0,5)],k:0,right:0,wrong:[],lives:PBLIVES,hp:PBHP,combo:0,t0:Date.now()};
 pbAsk();
}
function pbArena(){
 const p=PBS[PBR.i];
 return `<div class="arena" id="pbarena"><div class="stars"></div><div class="ground"></div>
  <div class="combo ${PBR.combo>=3?'hot':''}" id="pbcombo">${PBR.combo>=3?'🔥 Chuỗi '+PBR.combo:'Chuỗi '+PBR.combo}</div>
  <div class="hpw"><b>${esc(p.boss)}</b><div class="hp"><i id="pbhp" style="width:${PBR.hp/PBHP*100}%"></i></div><div class="hearts" id="pbhearts">${'❤️'.repeat(PBR.lives)}${'🖤'.repeat(PBLIVES-PBR.lives)}</div></div>
  <div class="fighter hero" id="pb-hero">${px('cub')}</div><div class="fighter foe big ${PBR.k>=10?'rage':''}" id="pb-foe">${px(SPR[p.spr]?p.spr:'stork')}</div></div>`;
}
function pbAsk(){
 clearInterval(chTimer);
 const k=PBR.k,it=PBR.list[k],w=k<5?0:k<10?1:2;let body,opts=null;
 if(it.k==='mc'){
  opts=shuffle(it.o);
  body=`<p class="qtext ${w===2?'long':''}">${esc(it.q).replace(/___/g,'<span class="blank">?</span>')}</p>${w===2?'<div class="lbl" style="margin-top:8px">Chọn mệnh đề hoàn thành câu</div>':''}<div class="opts ${w===2?'longopts':''}" id="pbopts">${opts.map((o,j)=>`<button class="opt" data-k="${j}"><span class="k">${'ABCD'[j]}</span><span>${esc(o[0])}</span></button>`).join('')}</div>`;
 }else{
  let n=0;
  const sent=it.p.map(x=>typeof x==='string'?esc(x):`<button class="seg" data-k="${n}">${esc(x[0])}<sup>${'ABCD'[n++]}</sup></button>`).join('');
  body=`<p class="qtext errline">${sent}</p><div class="lbl" style="margin-top:8px">Tìm lỗi sai: chạm vào phần sai, hoặc chọn chữ cái</div><div class="opts errpick" id="pbopts">${[0,1,2,3].map(j=>`<button class="opt" data-k="${j}"><span>${'ABCD'[j]}</span></button>`).join('')}</div>`;
 }
 $('ch-play').innerHTML=`<div class="screenhead"><button class="iconbtn" id="pbb" aria-label="Rời phó bản">←</button><div><div class="lbl">${esc(PBS[PBR.i].n)} · Đợt ${w+1}: ${WAVES[w]}</div><h2>Câu ${k+1}/15</h2></div></div>
  ${pbArena()}
  <div class="vatrack">${PBR.list.map((_,j)=>`<i class="${j<k?(PBR.wrong.includes(j)?'x':'v'):j===k?'now':''}" style="--tc:${['var(--bronze)','var(--silver)','var(--gold)'][j<5?0:j<10?1:2]}"></i>`).join('')}</div>
  <div class="progress"><span>${k===10?'⚠️ Trùm nổi giận!':k>10?'🔥 Đợt nâng cao':'Đợt '+(w+1)+' · '+WAVES[w]}</span><span id="ch-sec">${PBT}s</span></div>
  <div class="timebar"><i id="ch-tb"></i></div>
  <div class="qcard" id="pbq">${body}<div id="pbfb"></div></div>`;
 $('pbb').onclick=()=>{clearInterval(chTimer);show('pb')};
 $('pbq').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>pbAnswer(opts,+b.dataset.k));
 const end=Date.now()+PBT*1000;
 chTimer=setInterval(()=>{const left=Math.max(0,end-Date.now());const tb=$('ch-tb');if(!tb){clearInterval(chTimer);return}
  tb.style.width=(left/(PBT*1000)*100)+'%';tb.classList.toggle('low',left<15000);$('ch-sec').textContent=Math.ceil(left/1000)+'s';
  if(left<=0){clearInterval(chTimer);pbAnswer(opts,-1)}},250);
 window.scrollTo(0,0);
}
function pbAnswer(opts,pick){
 const q=$('pbq');if(!q||q.classList.contains('locked'))return;q.classList.add('locked');clearInterval(chTimer);
 const it=PBR.list[PBR.k],mark=(j,c)=>q.querySelectorAll(`[data-k="${j}"]`).forEach(b=>b.classList.add(c));let ok,fb;
 if(it.k==='mc'){const ci=opts.findIndex(o=>o[1]==='');ok=pick===ci;mark(ci,'good');if(!ok&&pick>=0)mark(pick,'bad');
  fb=ok?`<div>${esc(it.ok)}</div>`:`${pick>=0?`<div>${esc(opts[pick][1])}</div>`:''}<div>Đáp án đúng: <b>${esc(opts[ci][0])}</b>. ${esc(it.ok)}</div>`}
 else{ok=pick===it.a;mark(it.a,'good');if(!ok&&pick>=0)mark(pick,'bad');
  fb=ok?`<div>Sửa: <b>${esc(it.fix)}</b>. ${esc(it.ok)}</div>`:`<div>Lỗi nằm ở phần <b>${'ABCD'[it.a]}</b>, sửa thành <b>${esc(it.fix)}</b>. ${esc(it.ok)}</div>`}
 let head;
 if(ok){PBR.right++;PBR.combo++;const roar=PBR.combo%3===0;PBR.hp=Math.max(0,PBR.hp-(roar?2:1));S.xp+=roar?25:20;
  anim($('pb-hero'),'lunge');setTimeout(()=>anim($('pb-foe'),'hit'),160);
  if(roar){sfx.roar();const r=document.createElement('div');r.className='roar';r.textContent='HỔ GẦM!';$('pbarena').appendChild(r);setTimeout(()=>r.remove(),900)}else sfx.hit();
  head=`<div class="verdict ok">${PRAISE[Math.random()*PRAISE.length|0]} +${roar?25:20} ⭐${roar?' · Hổ Gầm!':''}</div>`}
 else{PBR.combo=0;PBR.lives--;PBR.wrong.push(PBR.k);sfx.bad();anim(q,'shake');anim($('pb-hero'),'hit');
  head=`<div class="verdict no">${pick<0?'Hết giờ!':'Trúng đòn phản công!'} Mất 1 tim.</div>`}
 save();
 const hp=$('pbhp');if(hp)hp.style.width=(PBR.hp/PBHP*100)+'%';
 const he=$('pbhearts');if(he)he.textContent='❤️'.repeat(PBR.lives)+'🖤'.repeat(PBLIVES-PBR.lives);
 const c=$('pbcombo');if(c){c.textContent=PBR.combo>=3?'🔥 Chuỗi '+PBR.combo:'Chuỗi '+PBR.combo;c.classList.toggle('hot',PBR.combo>=3)}
 const over=PBR.lives<=0,last=PBR.k===14;
 $('pbfb').innerHTML=`<div class="fb">${px('elder')}<div class="bubble">${head}${fb}</div></div><div class="nextrow"><button class="btn full" id="pbnx">${over||last?'Xem kết quả':'Câu tiếp'}</button></div>`;
 $('pbnx').onclick=()=>{if(over||last)pbEnd();else{PBR.k++;pbAsk()}};
 $('pbfb').scrollIntoView({block:'nearest',behavior:'smooth'});
}
function pbEnd(){
 const p=PBS[PBR.i],st=pbState(),sec=Math.round((Date.now()-PBR.t0)/1000),win=PBR.lives>0,r=PBR.right;
 const nstar=win?(PBR.lives>=5?3:PBR.lives>=3?2:1):0,prev=st[p.k]||{},first=win&&!prev.win;
 st[p.k]={win:!!(prev.win||win),best:Math.max(prev.best||0,r),stars:Math.max(prev.stars||0,nstar)};
 if(first)S.xp+=100;bumpStreak();save();win?sfx.win():sfx.bad();
 const done=PBR.k+1;
 const rows=[0,1,2].map(wv=>{const idx=[0,1,2,3,4].map(j=>wv*5+j).filter(j=>j<done),got=idx.filter(j=>!PBR.wrong.includes(j)).length;
  return `<div class="vrow" style="--tc:${['var(--bronze)','var(--silver)','var(--gold)'][wv]}"><span>Đợt ${wv+1} · ${WAVES[wv]}</span><div class="vbar"><i style="width:${idx.length?got/5*100:0}%"></i></div><b>${idx.length?got+'/5':'–'}</b></div>`}).join('');
 const miss=PBR.wrong.map(j=>{const it=PBR.list[j];return `<div class="missrow"><b>Câu ${j+1}</b> · ${esc(it.k==='mc'?it.o[0][0]:'Phần '+'ABCD'[it.a]+' → '+it.fix)}</div>`}).join('');
 const code=`TSGQ|${S.name}|${p.k}|${r}/15|${win?'thang':'thua'}|${sec}s`;
 const nx=PBR.i+1<PBS.length&&pbOpen(PBR.i+1)?PBR.i+1:null;
 $('ch-play').innerHTML=`<div class="phase">${win?px('cub'):px(SPR[p.spr]?p.spr:'stork')}
  <div class="lbl">${esc(p.n)} · ${sec} giây</div>
  <h2>${win?'Hạ gục '+esc(p.boss)+'!':'Em đã gục ngã'}</h2>
  ${win?`<div class="bigstars" style="color:var(--gold)">${stars(nstar)}</div>`:''}
  <div class="vascore">${r}<small>/15</small></div>
  <p>${win?(first?'+100 ⭐ thưởng lần đầu hạ trùm. ':''):`Hết ${PBLIVES} tim ở câu ${done}. Ôn lại các câu sai rồi phục thù nhé. `}Kỷ lục: ${st[p.k].best}/15.</p></div>
  <div class="box"><h3>🏆 Thứ hạng của em</h3><div id="pbmyrank"><p>${CFG.SCRIPT_URL?'Đang cập nhật bảng xếp hạng…':'Bảng xếp hạng cần kết nối máy nhận kết quả.'}</p></div></div>
  <div class="box"><h3>Kết quả theo đợt</h3>${rows}</div>
  ${miss?`<div class="box"><h3>Đáp án các câu em sai</h3>${miss}</div>`:''}
  <p class="sendst" id="sendst">${sendNote()}</p>
  <div class="homecta">${nx!==null&&win?`<button class="btn full" id="pbn">Phó bản tiếp: ${esc(PBS[nx].n)}</button>`:''}<button class="btn ${nx!==null&&win?'ghost':''} full" id="pbr">${win?'Đánh lại để lấy 3 sao':'Phục thù'}</button><button class="btn ghost full" id="pbl">Về danh sách phó bản</button></div>`;
 if($('pbn'))$('pbn').onclick=()=>pbIntro(nx);
 $('pbr').onclick=()=>pbIntro(PBR.i);$('pbl').onclick=()=>show('pb');
 report({che_do:'Phó bản',nhom:p.k,diem:r,tong:15,chi_tiet:(win?'Thắng · còn '+PBR.lives+' tim':'Thua ở câu '+done)+' · sai câu: '+(PBR.wrong.map(j=>j+1).join(', ')||'không'),thoi_gian:sec,ma:code});
 if(CFG.SCRIPT_URL)setTimeout(()=>loadRank(p.k,'pbmyrank',5,true),2500);
 window.scrollTo(0,0);
}
/* ---------- bảng xếp hạng ---------- */
const normName=s=>String(s||'').trim().toLowerCase().replace(/\s+/g,' ');
function rankHTML(list,max,mine){
 if(!list.length)return '<p>Chưa có ai hạ phó bản này. Em hãy là người đầu tiên!</p>';
 const me=normName(S.name),pos=list.findIndex(x=>normName(x.ten)===me);
 let h=(mine?`<p class="myrank">${pos>=0?`Em đang đứng <b>hạng ${pos+1}</b> trên ${list.length} Hổ đã vào phó bản này.`:'Kết quả của em đang được cập nhật, em mở lại bảng sau ít phút nhé.'}</p>`:'')+'<ol class="rank">';
 list.slice(0,max).forEach((x,i)=>{h+=`<li class="${normName(x.ten)===me?'me':''}"><span class="rk">${i<3?['🥇','🥈','🥉'][i]:i+1}</span><span class="rn">${esc(x.ten)}</span><span class="rs">${esc(x.diem)}/15</span><span class="rt">${esc(x.tg)}s</span></li>`});
 if(pos>=max){const x=list[pos];h+=`<li class="me gap"><span class="rk">${pos+1}</span><span class="rn">${esc(x.ten)}</span><span class="rs">${esc(x.diem)}/15</span><span class="rt">${esc(x.tg)}s</span></li>`}
 return h+'</ol>';
}
function loadRank(k,elId,max,mine){
 const el=()=>document.getElementById(elId);
 if(!CFG.SCRIPT_URL){if(el())el().innerHTML='<p>Bảng xếp hạng cần kết nối máy nhận kết quả.</p>';return}
 fetch(CFG.SCRIPT_URL+'?bxh='+encodeURIComponent(k)+'&t='+Date.now()).then(r=>r.json()).then(d=>{if(el())el().innerHTML=rankHTML(Array.isArray(d.list)?d.list:[],max,mine)})
  .catch(()=>{if(el())el().innerHTML='<p>Chưa tải được bảng xếp hạng. Kiểm tra mạng rồi thử lại.</p>'});
}
function pbRankScreen(i){
 const p=PBS[i];
 $('ch-play').innerHTML=`<div class="screenhead"><button class="iconbtn" id="pbb" aria-label="Về danh sách phó bản">←</button><div><div class="lbl">Bảng xếp hạng · Phó bản ${i+1}</div><h2>${esc(p.n)}</h2></div></div>
  <div class="box"><p>Xếp theo số câu đúng cao nhất của mỗi Hổ; bằng điểm thì ai nhanh hơn xếp trên.</p><div id="pbrankall"><p>Đang tải…</p></div></div>
  <div class="homecta"><button class="btn ghost full" id="pbrl">Tải lại</button></div>`;
 $('pbb').onclick=()=>show('pb');$('pbrl').onclick=()=>loadRank(p.k,'pbrankall',20,true);
 show('chal');loadRank(p.k,'pbrankall',20,true);
}

/* ================= GỬI KẾT QUẢ VỀ GOOGLE SHEET ================= */
const CFG=window.TSGQ_CONFIG||{};
const OUT='tsgq-outbox';
function outbox(){try{return JSON.parse(localStorage.getItem(OUT)||'[]')}catch(e){return[]}}
function setOutbox(a){try{localStorage.setItem(OUT,JSON.stringify(a))}catch(e){}}
function postResult(o){return fetch(CFG.SCRIPT_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(o)})}
function sendNote(){return CFG.SCRIPT_URL?'Đang gửi kết quả cho thầy cô…':''}
function report(o){
 if(!CFG.SCRIPT_URL)return;
 o=Object.assign({ten:S.name,lop:'',xp:S.xp,luc:new Date().toLocaleString('vi-VN'),hs:snapshot()},o);
 const say=t=>{const el=document.getElementById('sendst');if(el)el.textContent=t};
 postResult(o).then(()=>say('✓ Đã tự gửi kết quả cho thầy cô.'))
  .catch(()=>{const a=outbox();a.push(o);setOutbox(a);say('Chưa có mạng. Kết quả sẽ tự gửi khi em mở lại game lúc có mạng.')});
}
function flushOutbox(){if(!CFG.SCRIPT_URL)return;const a=outbox();if(!a.length)return;setOutbox([]);a.forEach(o=>postResult(o).catch(()=>{const b=outbox();b.push(o);setOutbox(b)}))}

/* ================= LƯU TIẾN ĐỘ VỀ GOOGLE SHEET ================= */
let lastXp=S.xp;
function snapshot(){
 const st=S.chain||{},pb=S.pb||{};lastXp=S.xp;
 const loi=Object.entries(S.codes||{}).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,12).map(x=>x[0]+':'+x[1]).join(',');
 return{ma:S.maho,ten:S.name,xp:S.xp,man:S.cleared.length,ai:Object.values(st).filter(x=>x&&x.done).length,pb:Object.values(pb).filter(x=>x&&x.win).length,ex:S.ex&&S.ex.best!=null?S.ex.best:null,loi,dl:S};
}
function pushSave(){return postResult({viec:'luu',hs:snapshot()})}
/* Rời game giữa chừng mà có tiến bộ thì cũng lưu */
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='hidden'||!CFG.SCRIPT_URL||!S.name||S.xp===lastXp)return;
 try{navigator.sendBeacon(CFG.SCRIPT_URL,new Blob([JSON.stringify({viec:'luu',hs:snapshot()})],{type:'text/plain;charset=utf-8'}))}catch(e){}});
function restoreFrom(ma,say){
 ma=ma.trim().toUpperCase().replace(/\s/g,'');if(/^[A-Z0-9]{8}$/.test(ma))ma='HO-'+ma;
 if(!MAHO.test(ma)){say('Mã Hổ có dạng HO- và 8 chữ, số. Em xem lại nhé.');return}
 say('Đang tìm…');
 fetch(CFG.SCRIPT_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({viec:'khoiphuc',ma})}).then(r=>r.json()).then(d=>{
  if(!d.ok){say(d.loi==='khong_co'?'Không tìm thấy mã này. Em xem lại từng chữ nhé.':d.loi==='cho'?'Nhiều người đang nhập sai mã, em chờ 10 phút rồi thử lại.':'Chưa mở được mã này. Em báo thầy cô nhé.');return}
  const x=JSON.parse(JSON.stringify(d.dl),(k,v)=>typeof v==='string'?v.replace(/[<>"]/g,''):v),b=blank();
  if(!x||typeof x!=='object'||!Array.isArray(x.cleared)||!Array.isArray(x.cards)||!Array.isArray(x.missed)){say('Dữ liệu của mã này bị hỏng. Em báo thầy cô nhé.');return}
  S=Object.assign(b,x,{xp:Number(x.xp)||0,name:String(x.name||d.ten||''),maho:ma});if(!S.streak||typeof S.streak!=='object')S.streak={last:'',n:0};
  lastXp=S.xp;save();$('tname').value=S.name;show('map');toast('Đã lấy lại tiến độ của '+S.name+'.');
 }).catch(()=>say('Chưa kết nối được. Kiểm tra mạng rồi thử lại.'));
}
$('rs-open').onclick=()=>{$('rs-box').hidden=false;$('rs-open').hidden=true;$('rs-ma').focus()};
$('rs-form').onsubmit=e=>{e.preventDefault();restoreFrom($('rs-ma').value,t=>$('rs-say').textContent=t)};
if(!CFG.SCRIPT_URL)$('rs-open').hidden=true;

/* ================= ANH HÙNG BẢNG ================= */
let AHT='tong';
function ahHTML(d){
 const list=Array.isArray(d.list)?d.list:[],me=normName(S.name),pos=list.findIndex(x=>normName(x.ten)===me);
 if(!list.length)return `<p>${AHT==='tuan'?'Tuần này chưa ai ghi điểm. Em mở hàng đi!':'Chưa có ai trên bảng. Em mở hàng đi!'}</p>`;
 const top=list.slice(0,3),ord=top.length===3?[1,0,2]:top.map((_,i)=>i);
 const li=(x,i,c)=>`<li class="${i===pos?'me':''} ${c||''}"><span class="rk">${i+1}</span><span class="rn">${esc(x.ten)}</span><span class="rs">${esc(x.diem)}</span><span class="rt">${esc(x.chang)} chặng</span></li>`;
 return `<p class="myrank">${pos>=0?`Em đang hạng <b>${pos+1}</b> trong ${Number(d.tong)||list.length} Hổ, ${esc(list[pos].diem)} điểm.${pos>0?` Thêm ${list[pos-1].diem-list[pos].diem+1} điểm là vượt ${esc(list[pos-1].ten)}.`:' Giữ vững ngôi đầu nhé!'}`:'Em chưa có tên ở đây. Qua một màn, một ải hoặc một phó bản là có điểm.'}</p>
  <div class="podium n${top.length}">${ord.map(i=>`<div class="pod p${i+1} ${i===pos?'me':''}"><span class="md">${['🥇','🥈','🥉'][i]}</span><b>${esc(top[i].ten)}</b><i>${esc(top[i].diem)}</i></div>`).join('')}</div>
  ${list.length>3?`<ol class="rank">${list.slice(3,30).map((x,i)=>li(x,i+3)).join('')}${pos>=30?li(list[pos],pos,'gap'):''}</ol>`:''}`;
}
function loadAH(){
 const t=AHT,el=$('ah-list');el.innerHTML='<p>Đang tải bảng vàng…</p>';
 if(!CFG.SCRIPT_URL){el.innerHTML='<p>Bảng này cần kết nối máy nhận kết quả.</p>';return}
 fetch(CFG.SCRIPT_URL+'?ah='+t+'&t='+Date.now()).then(r=>r.json()).then(d=>{if(t===AHT)el.innerHTML=ahHTML(d)})
  .catch(()=>{if(t===AHT)el.innerHTML='<p>Chưa tải được bảng. Kiểm tra mạng rồi bấm Tải lại.</p>'});
}
function renderAH(){
 document.querySelectorAll('#ah-tabs button').forEach(b=>{const on=b.dataset.t===AHT;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.onclick=()=>{AHT=b.dataset.t;renderAH()}});
 $('ah-ma').textContent=S.maho;$('ah-re').onclick=loadAH;
 $('ah-copy').onclick=()=>{const ok=()=>toast('Đã chép Mã Hổ.');try{navigator.clipboard.writeText(S.maho).then(ok,()=>toast('Em chép tay mã này nhé.'))}catch(e){toast('Em chép tay mã này nhé.')}};
 const w=$('ah-switch');w.textContent='Bạn khác muốn chơi trên máy này';w.dataset.s='';
 w.onclick=()=>{
  if(!w.dataset.s){w.dataset.s='1';w.textContent=`Đã ghi lại mã ${S.maho}? Bấm lần nữa để đổi người chơi`;return}
  if(w.dataset.s==='2')return;w.dataset.s='2';w.textContent='Đang lưu tiến độ…';
  pushSave().then(()=>{const snd=S.sound;S=blank();S.mapv=2;S.sound=snd;S.maho=newMaHo();lastXp=0;save();location.reload()})
   .catch(()=>{w.dataset.s='';w.textContent='Bạn khác muốn chơi trên máy này';toast('Chưa có mạng nên chưa lưu được. Em thử lại khi có mạng nhé.')});
 };
 loadAH();
}
$('mg-ah').onclick=()=>show('ah');

/* ================= BOOT ================= */
flushOutbox();
show('home');
}
