/* Back to Roots: Thất Sơn Grammar Quest – mã game. Dữ liệu câu hỏi đến từ js/data.js */
function startGame(D){
/* ================= SPRITES ================= */
const PAL={k:'#1A1210',o:'#F28C28',d:'#B9560F',w:'#FFF7EA',p:'#F2A1A8',r:'#E53C32',y:'#F2C14E',v:'#6B4FA0',n:'#8B5A2B',s:'#E8C07A',g:'#3E8C5A'};
const SPR={
 cub:["................","..kk........kk..",".kpok......kopk.",".koookkkkkkoook.","kooooookkooooook","koooookookoooook","kookwoooooowkook","kookkooooookkook","kdoowwwwwwwwoodk","kdowwwwkkwwwwodk","koowwkwkkwkwwook",".koowwwwwwwwook.","..kkoowwwwookk..","..kdoowwwwoodk..","..kooowwwwoook..","..kwwkkkkkkwwk.."],
 elder:["................","..kk........kk..",".kpok......kopk.",".koookkkkkkoook.","kooooookkooooook","kwwwookookoowwwk","kookwoooooowkook","kookkooooookkook","kdoowwwwwwwwoodk","kdowwwwkkwwwwodk","koowwkwkkwkwwook",".kwwwwwwwwwwwwk.","..kwwwwwwwwwwk..","...kwwwwwwwwk...","....kwwwwwwk....",".....kwwwwk....."],
 stork:["................",".....kkkk.......","....kwwwwk......","....kwrwwk......","oooooowwwk......","....kkwwwk......","......kwwk......","......kwwk......","......kwwwkkk...",".....kwwwwwwwkk.",".....kwwwwwwkkkk","......kwwwwkkk..",".......kkkkk....","........o.o.....","........o.o.....",".......oo.oo...."],
 boss:["....y.y.y.......","....kyyyyk......","....kwwwwk......","....kwrwwk......","oooooowwwk......","....kkwwwk......","......kwwk......","......kwwk......","......kwwwkkk...",".....kwwwwwwwkk.",".....kwwwwwwkkkk","......kwwwwkkk..",".......kkkkk....","........o.o.....","........o.o.....",".......oo.oo...."],
 bat:["................","..k..........k..",".kvk........kvk.",".kvvk......kvvk.","kvvvvk.kk.kvvvvk","kvvvvvkvvkvvvvvk","kvvvvkvvvvkvvvvk","kvvvkvrvvrvkvvvk",".kvvkvvvvvvkvvk.","..kvkvwvvwvkvk..","...kkvvvvvvkk...",".....kvvvvk.....","......kvvk......",".......kk.......","................","................"],
 scare:["......kkkk......",".....knnnnk.....","....knnnnnnk....","...kkkkkkkkkk...","....kssssssk....","....kskssksk....","....kssssssk....","....ksskkssk....","..kkkkggggkkkk..","..ksggggggggsk..","..k.kggggggk.k..","....kggggggk....","....kgnggngk....",".....kggggk.....",".......nn.......","......nnnn......"]
};
function px(name,flip,over){
  const P=over?Object.assign({},PAL,over):PAL;
  const g=SPR[name],h=g.length,w=g[0].length;let r='';
  for(let y=0;y<h;y++){let x=0;while(x<w){const c=g[y][x];if(c==='.'){x++;continue}let e=x;while(e<w&&g[y][e]===c)e++;r+=`<rect x="${x}" y="${y}" width="${e-x}" height="1" fill="${P[c]}"/>`;x=e}}
  return `<svg class="px" viewBox="0 0 ${w} ${h}" ${flip?'style="transform:scaleX(-1)"':''} aria-hidden="true">${r}</svg>`;
}

/* ================= DATA ================= */
const STAGES=[{n:'Hổ Con',at:0},{n:'Hổ Tơ',at:2},{n:'Hổ Săn',at:4},{n:'Hổ Chiến',at:6},{n:'Chúa Sơn Lâm',at:8},{n:'Hổ Có Cánh',at:10}];
const LEVELS=[
 {n:'Rừng tràm Trà Sư',g:'To be & trật tự câu',m:'Cò Trắng Thiếu Be'},
 {n:'Hồ Tà Pạ',g:'Hiện tại đơn',m:'Rắn Quên S'},
 {n:'Núi Tượng',g:'Hiện tại tiếp diễn',m:'Voi Đá Thiếu Be-ing'},
 {n:'Núi Két',g:'Quá khứ đơn',m:'Két Nhại Did-ed'},
 {n:'Núi Nước',g:'Hiện tại hoàn thành',m:'Thủy Quái For-Since'},
 {n:'Núi Dài Năm Giếng',g:'Tương lai will / be going to',m:'Ma Giếng Will-To'},
 {n:'Núi Dài',g:'Danh từ & mạo từ a/an/the',m:'Rồng Ngủ A-An'},
 {n:'Núi Cô Tô',g:'Đại từ & sở hữu',m:"Phượng Nhầm It's-Its"},
 {n:'Núi Sam',g:'Giới từ in / on / at',m:'Sam Biển Lạc In-On-At'},
 {n:'Núi Cấm',g:'So sánh hơn & so sánh nhất',m:'Đại Vương Lỗi · Trùm Cuối'}
];
const CODES={
 B1:{m:'Cò Trắng Thiếu Be',d:'Thiếu to be trước tính từ / danh từ / nơi chốn'},
 B2:{m:'Cò Lạc Am-Is-Are',d:'Chọn sai am / is / are theo chủ ngữ'},
 B3:{m:'Cò Mượn Do-Does',d:'Dùng do / does với to be'},
 B4:{m:'Cò Thừa Be',d:'Thêm be trước động từ thường'},
 B5:{m:'Cò Ngược Not',d:'Sai vị trí not hoặc trật tự câu hỏi'},
 B6:{m:'Cò Lộn Trật Tự',d:'Sai trật tự S + V + O'}
};
/* q: text with ___ ; o: [text, code|'' (correct), feedback] ; first listed is not necessarily correct */
const Q=D.m1;
const PRACTICE=D.practice, BOSS=D.boss;
const PRAISE=['Vồ trúng rồi!','Chuẩn luôn!','Hổ Con giỏi lắm!','Trúng đòn!','Quá đỉnh!'];

/* ================= STATE ================= */
const KEY='tsgq-v1';
function blank(){return{name:'',xp:0,cleared:[],codes:{},missed:[],cards:[],streak:{last:'',n:0},sound:true,best:{}}}
let S=blank();
try{const raw=localStorage.getItem(KEY);if(raw)S=Object.assign(blank(),JSON.parse(raw))}catch(e){}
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
const SCREENS=['home','map','lesson','battle','reward','book','cards','chain','chal','pb'];
function show(n){SCREENS.forEach(s=>$('s-'+s).hidden=s!==n);window.scrollTo(0,0);if(n==='map')renderMap();if(n==='book')renderBook();if(n==='cards')renderCards();if(n!=='chal')clearInterval(chTimer);if(n==='pb')renderPB();if(n==='chain'){$('ch-elder').innerHTML=px('elder');renderChain()}}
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
 const cur=S.cleared.length;let h='';
 for(let k=LEVELS.length-1;k>=0;k--){
  const L=LEVELS[k],n=k+1,done=S.cleared.includes(n),open=!done&&n===cur+1,st=done?'done':open?'open':'locked';
  h+=`<button class="node ${st} ${n===10?'final':''}" data-lv="${n}">
   <span class="pin">${done?'✓':n===10?'⛰':n}</span>
   ${open?`<span class="here">${px('cub')}</span>`:''}
   <span class="card"><h3>${L.n}</h3><div class="g">${L.g}</div><div class="mon">👾 ${L.m}</div></span></button>`;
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
function openLevel(n){
 if(n===1){$('lesson-elder').innerHTML=px('elder');show('lesson');return}
 if(S.cleared.length<n-1){toast(`Hạ quái màn ${n-1} trước để mở ${LEVELS[n-1].n} nhé.`);return}
 toast(`Ông Hổ đang chuẩn bị ${LEVELS[n-1].n}. Màn này sắp mở!`);
}
$('d-book').onclick=()=>show('book');
$('d-cards').onclick=()=>show('cards');
$('d-review').onclick=startReview;
$('book-review').onclick=startReview;
$('to-battle').onclick=()=>startBattle('practice');

/* ================= BATTLE ================= */
let B=null;
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
function startBattle(mode,list){
 const boss=mode==='boss';
 B={mode,list:list||(boss?shuffle(BOSS):PRACTICE.slice()),i:0,combo:0,right:0,wrong:0,hpMax:boss?5:10};
 B.hp=B.hpMax;
 $('b-phase').textContent=mode==='review'?'Nhiệm vụ cá nhân · Quái quay lại':boss?'Màn 1 · Trùm màn':'Màn 1 · Luyện tập';
 $('b-title').textContent=mode==='review'?'Quái của em quay lại':boss?'Cò Chúa Thiếu Be':'Đánh quái nhỏ';
 $('b-foename').textContent=boss?'Cò Chúa Thiếu Be':mode==='review'?'Bầy Cò quay lại':'Cò Trắng Thiếu Be';
 $('f-hero').innerHTML=px('cub');$('f-foe').innerHTML=px(boss?'boss':'stork');
 $('f-foe').classList.toggle('big',boss);
 $('b-hearts').hidden=!boss;document.querySelector('.hp').hidden=boss;
 show('battle');drawHud();askQ();
}
function drawHud(){
 $('b-hp').style.width=(B.hp/B.hpMax*100)+'%';
 if(B.mode==='boss')$('b-hearts').textContent='❤️'.repeat(B.hp)+'🖤'.repeat(B.hpMax-B.hp);
 const c=$('b-combo');c.textContent=B.combo>=3?`🔥 Chuỗi ${B.combo}`:`Chuỗi ${B.combo}`;c.classList.toggle('hot',B.combo>=3);
}
function askQ(){
 const qi=B.list[B.i],q=Q[qi],opts=shuffle(q.o);
 const text=esc(q.q).replace(/___/g,'<span class="blank">?</span>');
 const total=B.list.length,need=B.mode==='boss'?' · cần đúng 4/5':'';
 $('b-body').innerHTML=`<div class="progress"><span>Câu ${B.i+1}/${total}${need}</span><span>⭐ ${S.xp}</span></div>
  <div class="qcard" id="qc"><p class="qtext">${text}</p><div class="opts" id="opts">${opts.map((o,k)=>`<button class="opt" data-k="${k}"><span class="k">${'ABCD'[k]}</span><span>${esc(o[0])}</span></button>`).join('')}</div><div id="fbx"></div></div>`;
 $('opts').querySelectorAll('.opt').forEach(b=>b.onclick=()=>answer(qi,opts,+b.dataset.k));
}
function answer(qi,opts,k){
 const box=$('opts');if(box.classList.contains('locked'))return;box.classList.add('locked');
 const pick=opts[k],ok=pick[1]==='',q=Q[qi],btns=box.querySelectorAll('.opt');
 const ci=opts.findIndex(o=>o[1]==='');btns[ci].classList.add('good');
 const hero=$('f-hero'),foe=$('f-foe');
 let fb='';
 if(ok){
  B.combo++;B.right++;let roar=B.combo%3===0;
  let gain=10+(roar?5:0)+(B.mode==='review'?5:0);S.xp+=gain;
  const dmg=B.mode==='boss'?1:(roar?2:1);B.hp=Math.max(0,B.hp-dmg);
  anim(hero,'lunge');setTimeout(()=>anim(foe,'hit'),160);
  if(roar){sfx.roar();const r=document.createElement('div');r.className='roar';r.textContent='HỔ GẦM!';$('arena').appendChild(r);setTimeout(()=>r.remove(),900)}else sfx.hit();
  if(B.mode==='review'){codesOf(qi).forEach(c=>{if(S.codes[c])S.codes[c]--});S.missed=S.missed.filter(x=>x!==qi)}
  fb=`<div class="verdict ok">${PRAISE[Math.random()*PRAISE.length|0]} +${gain} ⭐${roar?' · Hổ Gầm!':''}</div><div>${esc(q.ok)}</div>`;
 }else{
  btns[k].classList.add('bad');B.combo=0;B.wrong++;
  S.codes[pick[1]]=(S.codes[pick[1]]||0)+1;if(!S.missed.includes(qi))S.missed.push(qi);
  if(B.mode!=='boss')B.hp=Math.min(B.hpMax,B.hp+1);
  sfx.bad();anim(foe,'heal');anim($('qc'),'shake');
  const C=CODES[pick[1]];
  fb=`<div class="verdict no">Trượt rồi! ${B.mode==='boss'?'Trùm né được đòn.':'Quái hồi máu.'}</div>
   <div><span class="code">${pick[1]}</span><b>${esc(C.m)}</b> vừa cắn em: ${esc(pick[2])}</div>
   <div>Đáp án đúng: <b>${esc(opts[ci][0])}</b>. ${esc(q.ok)}</div>`;
 }
 if(B.mode==='boss'&&ok)B.hp=Math.max(0,B.hp);
 save();drawHud();
 const last=B.i===B.list.length-1;
 $('fbx').innerHTML=`<div class="fb">${px('elder')}<div class="bubble">${fb}</div></div><div class="nextrow"><button class="btn full" id="nx">${last?'Xem kết quả':'Câu tiếp'}</button></div>`;
 $('nx').onclick=()=>{if(last)endBattle();else{B.i++;askQ()}};
 $('nx').focus({preventScroll:true});
 $('fbx').scrollIntoView({block:'nearest',behavior:'smooth'});
}
function anim(el,c){if(!el)return;el.classList.remove(c);void el.offsetWidth;el.classList.add(c);setTimeout(()=>el.classList.remove(c),500)}
function codesOf(qi){return [...new Set(Q[qi].o.map(o=>o[1]).filter(Boolean))]}
function bumpStreak(){const d=new Date(),t=d.toISOString().slice(0,10),y=new Date(d-864e5).toISOString().slice(0,10);if(S.streak.last===t)return;S.streak.n=S.streak.last===y?S.streak.n+1:1;S.streak.last=t}
function endBattle(){
 bumpStreak();save();
 if(B.mode==='practice'){
  B.practice={right:B.right,total:B.list.length};
  const pr=B.practice;
  $('b-body').innerHTML=`<div class="phase">${px('boss')}<h2>Cò Chúa xuất hiện!</h2><p>Em vồ trúng ${pr.right}/${pr.total} đòn. Cò Trắng bỏ chạy và gọi <b>Cò Chúa Thiếu Be</b> tới. Hạ trùm: cần đúng 4 trên 5 câu.</p><button class="btn full" id="go-boss">Đánh trùm</button><button class="btn ghost full" id="re-lesson">Xem lại chiêu</button></div>`;
  $('go-boss').onclick=()=>{const keep=B.practice;startBattle('boss');B.practice=keep};
  $('re-lesson').onclick=()=>{$('lesson-elder').innerHTML=px('elder');show('lesson')};
  window.__lastPractice=pr;
  return;
 }
 if(B.mode==='review'){
  const r=B.right,t=B.list.length;
  $('b-body').innerHTML=`<div class="phase">${px('cub')}<h2>${r===t?'Đuổi sạch quái!':'Quái còn bám!'}</h2><p>Em đúng ${r}/${t} câu. ${weakTotal()?'Quái vẫn còn trong Sổ săn quái, mai đánh tiếp nhé.':'Sổ săn quái đã sạch. Giỏi lắm!'}</p><button class="btn full" id="bk">Về bản đồ</button></div>`;
  $('bk').onclick=()=>show('map');return;
 }
 /* boss */
 const win=B.right>=4;
 if(!win){
  sfx.bad();
  $('b-body').innerHTML=`<div class="phase">${px('boss')}<h2>Cò Chúa còn sức!</h2><p>Em đúng ${B.right}/5, cần 4/5 để thắng. Ông Hổ khuyên xem lại chiêu rồi đánh lại.</p><button class="btn full" id="rb">Đánh lại trùm</button><button class="btn ghost full" id="rl">Xem lại chiêu</button></div>`;
  $('rb').onclick=()=>startBattle('boss');$('rl').onclick=()=>{$('lesson-elder').innerHTML=px('elder');show('lesson')};
  return;
 }
 sfx.win();
 const first=!S.cleared.includes(1);
 if(first){S.cleared.push(1);S.cards.push(1);S.xp+=50}
 S.best[1]={practice:(window.__lastPractice||{}).right??null,boss:B.right,date:new Date().toISOString().slice(0,10)};
 save();renderReward(first);
}

/* ================= REWARD ================= */
function cardArt(){
 return `<svg class="art" viewBox="0 0 320 150" aria-hidden="true">
  <rect width="320" height="150" fill="#BFE3D2"/>
  <rect y="96" width="320" height="54" fill="#3E8C7A"/>
  <g fill="#2F6B4F">${[18,52,90,130,170,210,250,290].map((x,i)=>`<rect x="${x}" y="${40+(i%3)*6}" width="6" height="${60-(i%3)*6}" fill="#6B4E32"/><ellipse cx="${x+3}" cy="${38+(i%3)*6}" rx="20" ry="16"/>`).join('')}</g>
  <g fill="#2A7A68" opacity=".7"><rect x="0" y="104" width="320" height="3"/><rect x="0" y="118" width="320" height="2"/></g>
  <g transform="translate(150,44) scale(2.4)">${px('stork').replace(/<svg[^>]*>|<\/svg>/g,'')}</g>
 </svg>`;
}
function resultCode(){
 const p=window.__lastPractice||{},b=S.best[1]||{};
 const weak=Object.entries(S.codes).filter(([,v])=>v>0).map(([k,v])=>k+':'+v).join(',')||'none';
 return `TSGQ|${S.name}|M1|L${p.right??'-'}/10|T${b.boss??'-'}/5|${weak}|XP${S.xp}`;
}
function renderReward(first){
 const si=stageIdx(),nextAt=STAGES[si+1]?STAGES[si+1].at:null,left=nextAt!=null?nextAt-S.cleared.length:0;
 const p=window.__lastPractice||{right:'-'};
 const top=Object.entries(S.codes).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]).slice(0,2);
 $('s-reward').innerHTML=`<div class="reward">
  <div class="win">${px('cub').replace('class="px"','class="px" style="width:96px;height:96px"')}<div class="lbl">Màn 1 · Rừng tràm Trà Sư</div><h2>Hạ Cò Chúa!</h2>
   <span class="chip">${first?'+50 ⭐ thưởng qua màn':'Đã qua màn này trước đó'}</span></div>
  <div class="stats"><div class="st"><b>${p.right}/10</b><small>Luyện tập</small></div><div class="st"><b>${B.right}/5</b><small>Trùm màn</small></div><div class="st"><b>${S.xp}</b><small>Tổng ⭐</small></div></div>
  ${first?`<div class="lbl">Em nhận được thẻ địa danh</div>`:''}
  ${cardHTML(1)}
  <div class="box"><h3>🐯 ${STAGES[si].n}</h3><p>${left>0?`Qua thêm ${left} màn nữa để tiến hóa thành <b>${STAGES[si+1].n}</b>.`:'Em đã tiến hóa!'}</p></div>
  <div class="box"><h3>📖 Quái còn bám theo em</h3><p>${top.length?top.map(([c,v])=>`<span class="code">${c}</span>${esc(CODES[c].m)} (${v} lần)`).join('<br>')+'<br>Vào <b>Quái quay lại</b> để đánh 5 câu dành riêng cho em.':'Không quái nào bám theo. Tuyệt vời!'}</p></div>
  <div class="box"><h3>📤 Nộp kết quả cho thầy cô</h3><p class="sendst" id="sendst">${sendNote()}</p>
   <div class="copyrow"><input id="rcode" readonly value="${esc(resultCode())}" aria-label="Mã kết quả"><button class="btn ghost" id="cp" style="min-height:44px;padding:0 14px;font-size:1rem">Chép</button></div></div>
  <button class="btn full" id="rw-map">Về bản đồ</button>
 </div>`;
 $('cp').onclick=()=>{const v=$('rcode').value;try{navigator.clipboard.writeText(v).then(()=>toast('Đã chép mã kết quả.'),()=>{$('rcode').select();toast('Em bấm giữ để chép mã nhé.')})}catch(e){$('rcode').select();toast('Em bấm giữ để chép mã nhé.')}};
 $('rw-map').onclick=()=>show('map');
 report({che_do:'Màn 1',nhom:'M1',diem:B.right,tong:5,chi_tiet:`Luyện ${p.right}/10 · trùm ${B.right}/5 · lỗi ${Object.entries(S.codes).filter(([,v])=>v>0).map(([k,v])=>k+':'+v).join(',')||'không'}`,ma:resultCode()});
 show('reward');
}
function cardHTML(n){
 return `<div class="pcard">${cardArt()}<div class="body"><div class="no">THẺ 01 / 10 · AN GIANG IN ENGLISH</div><h3>Tra Su Cajuput Forest</h3>
  <p>Tra Su Cajuput Forest <b>is</b> in An Giang. It <b>is</b> home to many birds, like white storks. The forest <b>is</b> green and very quiet.</p>
  <p class="vi">Rừng tràm Trà Sư ở An Giang, là nhà của nhiều loài chim như cò trắng. Khu rừng xanh mát và rất yên tĩnh.</p></div></div>`;
}

/* ================= BOOK / REVIEW / CARDS ================= */
function weakTotal(){return Object.values(S.codes).reduce((a,b)=>a+(b>0?b:0),0)}
function renderBook(){
 $('book-list').innerHTML=Object.entries(CODES).map(([c,o])=>{const n=S.codes[c]||0;return `<div class="mrow ${n?'':'clear'}">${px('stork')}<div><b><span class="code">${c}</span>${esc(o.m)}</b><small>${esc(o.d)}</small></div><span class="n">${n||'✓'}</span></div>`}).join('');
 $('book-review').disabled=!weakTotal();$('book-review').style.opacity=weakTotal()?1:.5;
}
function startReview(){
 if(!weakTotal()){toast('Chưa có quái nào bám theo em. Vào màn 1 để săn quái nhé!');return}
 const score=qi=>codesOf(qi).reduce((a,c)=>a+(S.codes[c]||0),0)+(S.missed.includes(qi)?5:0);
 const pick=Q.map((_,i)=>i).filter(i=>score(i)>0).sort((a,b)=>score(b)-score(a)).slice(0,5);
 startBattle('review',shuffle(pick));
}
function renderCards(){
 $('card-grid').innerHTML=LEVELS.map((L,k)=>{const n=k+1,got=S.cards.includes(n);return got?`<button class="slot got" data-c="${n}"><span class="n">THẺ ${String(n).padStart(2,'0')}</span><b>${L.n}</b><small>Chạm để xem</small></button>`:`<div class="slot"><span class="n">THẺ ${String(n).padStart(2,'0')}</span><b>${L.n}</b><small>🔒 Hạ quái màn ${n} để nhận</small></div>`}).join('');
 $('card-view').innerHTML='';
 $('card-grid').querySelectorAll('.got').forEach(b=>b.onclick=()=>{$('card-view').innerHTML=cardHTML(+b.dataset.c);$('card-view').scrollIntoView({behavior:'smooth',block:'start'})});
}

/* ================= CHUỖI THỬ THÁCH: 15 ẢI ================= */
/* Mỗi câu: [đề, giải thích khi đúng, đáp án đúng, sai 1, phản hồi 1, sai 2, phản hồi 2, sai 3, phản hồi 3] */
const TIERS={
 b:{n:'Bậc Đồng',lv:'Cơ bản',c:'var(--bronze)',t:30,foe:'Cò Đồng Gác Ải'},
 m:{n:'Bậc Bạc',lv:'Trung cấp',c:'var(--silver)',t:40,foe:'Cò Bạc Gác Ải'},
 a:{n:'Bậc Vàng',lv:'Nâng cao',c:'var(--gold)',t:45,foe:'Cò Vàng Gác Ải'}
};
const CHAIN=D.chain;

/* ---------- engine ---------- */
let CH=null,chTimer=null;
function chState(){S.chain=S.chain||{};return S.chain}
function chOpen(i){return S.unlockAll||i===0||!!(chState()[i-1]&&chState()[i-1].done)}
function stars(n){return '★'.repeat(n)+'☆'.repeat(3-n)}
function renderChain(){
 const st=chState(),done=CHAIN.filter((_,i)=>st[i]&&st[i].done).length;
 $('ch-count').textContent=done+'/15';
 $('ch-list').innerHTML=['b','m','a'].map(t=>{
  const T=TIERS[t],idx=CHAIN.map((c,i)=>c.t===t?i:-1).filter(i=>i>=0),got=idx.filter(i=>st[i]&&st[i].done).length;
  return `<div class="tier" style="--tc:${T.c}"><div class="tierhead"><span class="medal${got===5?' won':''}">${got===5?'🏅':got+'/5'}</span><div><b>${T.n} · ${T.lv}</b><small>${T.t} giây mỗi câu · 3 mạng · ${got===5?'Đã nhận huy chương':'Qua đủ 5 ải để nhận huy chương'}</small></div></div>
  ${idx.map(i=>{const c=CHAIN[i],s=st[i],open=chOpen(i),ok=s&&s.done;
   return `<button class="crow ${ok?'ok':open?'open':'lock'}" data-ch="${i}"><span class="cn">${String(i+1).padStart(2,'0')}</span><span class="cname"><b>${esc(c.n)}</b><small>${ok?'Kỷ lục '+s.best+'/6':open?'Sẵn sàng':'Qua ải '+String(i).padStart(2,'0')+' để mở'}</small></span><span class="cst">${ok?stars(s.stars):open?'▶':'🔒'}</span></button>`}).join('')}</div>`}).join('');
 $('ch-list').querySelectorAll('.crow').forEach(b=>b.onclick=()=>{const i=+b.dataset.ch;if(!chOpen(i)){toast('Qua ải trước để mở ải này nhé.');return}chIntro(i)});
 $('va-sub').textContent=`${pbWins()} trùm đã hạ · 15 câu hỗn hợp mỗi phó bản · có bảng xếp hạng.`;
 {const eo=exOpen();$('ex-open').classList.toggle('lock',!eo);$('ex-ic').textContent=eo?(S.ex&&S.ex.wings?'🪽':'🔥'):'🔒';
  $('ex-sub').textContent=!eo?'15 câu dạng đề thi, khó dần. '+exNeedText()+' khóa.':S.ex&&S.ex.best!=null?`Kỷ lục ${S.ex.best}/15${S.ex.wings?' · đã có Đôi cánh':''}. Đúng 12/15 để nhận Đôi cánh Núi Cấm.`:'Đã mở! 15 câu dạng đề thi. Đúng 12/15 để nhận Đôi cánh Núi Cấm.'}
 $('ch-unlock').textContent=S.unlockAll?'Khóa lại theo thứ tự':'Giáo viên: mở tất cả ải để xem thử';
}
function chIntro(i){
 const c=CHAIN[i],T=TIERS[c.t];
 $('ch-play').innerHTML=`<div class="screenhead"><button class="iconbtn" id="chb" aria-label="Về chuỗi thử thách">←</button><div><div class="lbl">Ải ${String(i+1).padStart(2,'0')} · ${T.n} · ${T.lv}</div><h2>${esc(c.n)}</h2></div></div>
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
 $('ch-play').innerHTML=`<div class="screenhead"><button class="iconbtn" id="chb" aria-label="Bỏ ải">←</button><div><div class="lbl">${T.n} · ${T.lv}</div><h2>${esc(c.n)}</h2></div></div>${chArena()}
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
  ${medal?`<div class="medalwin" style="--tc:${T.c}">🏅 Huy chương ${T.n.replace('Bậc ','')} · hoàn thành 5 ải ${T.lv.toLowerCase()}</div>`:''}
  </div>
  ${CH.miss.length?`<div class="box"><h3>Câu cần xem lại</h3><p>${CH.miss.map(m=>esc(m)).join('<br>')}</p></div>`:''}
  <div class="box"><h3>📤 Mã kết quả</h3><p class="sendst" id="sendst">${sendNote()}</p><div class="copyrow"><input id="chcode" readonly value="${esc(code)}" aria-label="Mã kết quả"><button class="btn ghost" id="chcp" style="min-height:44px;padding:0 14px;font-size:1rem">Chép</button></div></div>
  <div class="homecta">${win&&nxt!==null?`<button class="btn full" id="chn">Ải tiếp: ${esc(CHAIN[nxt].n)}</button>`:''}<button class="btn ${win&&nxt!==null?'ghost':''} full" id="chr">${win?'Chơi lại để lấy 3 sao':'Thử lại'}</button><button class="btn ghost full" id="chl">Về chuỗi thử thách</button></div>`;
 if($('chn'))$('chn').onclick=()=>chIntro(nxt);
 $('chr').onclick=()=>chIntro(CH.i);
 report({che_do:'Thử thách',nhom:'A'+String(CH.i+1).padStart(2,'0'),diem:CH.right,tong:6,chi_tiet:(win?nstar+' sao':'thua · hết mạng')+' · '+c.n,thoi_gian:sec,ma:code});$('chl').onclick=()=>show('chain');
 $('chcp').onclick=()=>{const v=$('chcode').value;try{navigator.clipboard.writeText(v).then(()=>toast('Đã chép mã kết quả.'),()=>{$('chcode').select();toast('Em bấm giữ để chép mã nhé.')})}catch(e){$('chcode').select();toast('Em bấm giữ để chép mã nhé.')}};
 window.scrollTo(0,0);
}
$('d-chain').onclick=()=>show('chain');
$('ch-unlock').onclick=()=>{S.unlockAll=!S.unlockAll;save();renderChain();toast(S.unlockAll?'Đã mở tất cả 15 ải để xem thử.':'Đã khóa lại theo thứ tự.')};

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
 $('ch-play').innerHTML=`<div class="screenhead"><button class="iconbtn" id="vab" aria-label="Bỏ lượt vượt ải">←</button><div><div class="lbl">Vượt ải · ${T.n} · ${T.lv}</div><h2>Câu ${VA.k+1}/15</h2></div></div>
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
  return `<div class="vrow" style="--tc:${T.c}"><span>${T.n} · ${T.lv}</span><div class="vbar"><i style="width:${got/5*100}%"></i></div><b>${got}/5</b></div>`}).join('');
 const weak=VA.wrong.map(i=>`<button class="crow open weak" data-ch="${i}" style="--tc:${TIERS[CHAIN[i].t].c}"><span class="cn">${String(i+1).padStart(2,'0')}</span><span class="cname"><b>${esc(CHAIN[i].n)}</b><small>Luyện lại ải này</small></span><span class="cst">▶</span></button>`).join('');
 const code=`TSGQ|${S.name}|VA|${r}/15|sai:${VA.wrong.map(i=>String(i+1).padStart(2,'0')).join(',')||'0'}|${sec}s`;
 $('ch-play').innerHTML=`<div class="phase">${px(win?'cub':'stork')}
  <div class="lbl">Vượt ải · 15 câu · ${sec} giây</div>
  <h2>${win?'Vượt ải thành công!':'Chưa vượt được ải'}</h2>
  <div class="vascore">${r}<small>/15</small></div>
  <p>Sức mạnh hiện tại: <b>${rank}</b>. ${win?(prev.passed?'':'+50 ⭐ thưởng lần đầu vượt ải. '):'Cần đúng 10/15 để vượt ải. '}Kỷ lục: ${S.va.best}/15.</p></div>
  <div class="box"><h3>Kết quả theo bậc</h3>${tierRows}</div>
  ${weak?`<div class="box"><h3>Điểm ngữ pháp cần luyện</h3><p>Ông Hổ đề nghị em luyện lại các ải này.</p>${weak}</div>`:'<div class="box"><h3>Trọn vẹn 15/15</h3><p>Không sai điểm ngữ pháp nào. Như hổ thêm cánh!</p></div>'}
  <div class="box"><h3>📤 Mã kết quả</h3><p class="sendst" id="sendst">${sendNote()}</p><div class="copyrow"><input id="vacode" readonly value="${esc(code)}" aria-label="Mã kết quả"><button class="btn ghost" id="vacp" style="min-height:44px;padding:0 14px;font-size:1rem">Chép</button></div></div>
  <div class="homecta"><button class="btn full" id="var">Vượt ải lần nữa</button><button class="btn ghost full" id="val">Về chuỗi thử thách</button></div>`;
 $('ch-play').querySelectorAll('.weak').forEach(b=>b.onclick=()=>{const i=+b.dataset.ch;if(!chOpen(i)){toast('Ải này chưa mở. Qua các ải trước trong Chuỗi thử thách nhé.');return}chIntro(i)});
 $('var').onclick=vaIntro;
 report({che_do:'Vượt ải',nhom:'VA',diem:r,tong:15,chi_tiet:'Sai ải: '+(VA.wrong.map(i=>String(i+1).padStart(2,'0')).join(', ')||'không'),thoi_gian:sec,ma:code});$('val').onclick=()=>show('chain');
 $('vacp').onclick=()=>{const v=$('vacode').value;try{navigator.clipboard.writeText(v).then(()=>toast('Đã chép mã kết quả.'),()=>{$('vacode').select();toast('Em bấm giữ để chép mã nhé.')})}catch(e){$('vacode').select();toast('Em bấm giữ để chép mã nhé.')}};
 window.scrollTo(0,0);
}
function vaIntro(){
 const v=S.va||{};
 $('ch-play').innerHTML=`<div class="screenhead"><button class="iconbtn" id="vab" aria-label="Về chuỗi thử thách">←</button><div><div class="lbl">15 câu · 15 điểm ngữ pháp</div><h2>Vượt ải</h2></div></div>
  <div class="teach">${px('elder')}<div class="bubble">Mỗi ải ra <b>1 câu</b>, từ Đồng lên Vàng. Không mất mạng, nhưng có đồng hồ. Đúng <b>10/15</b> là vượt ải. Ta sẽ chỉ cho em điểm ngữ pháp nào còn yếu.</div></div>
  <div class="box"><h3>Luật chơi</h3><p>Câu 1–5: Bậc Đồng, 30 giây/câu<br>Câu 6–10: Bậc Bạc, 40 giây/câu<br>Câu 11–15: Bậc Vàng, 45 giây/câu<br>Mỗi lượt chơi ra câu khác nhau.</p></div>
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
function exOpen(){return S.unlockAll||!!(S.va&&S.va.passed)||pbWins()>=pbNeed()}
function exPart(k){return k<5?0:k<10?1:2}
function exIntro(){
 if(!exOpen()){toast(exNeedText()+' Vòng Extra nhé.');return}
 const e=S.ex||{};
 $('ch-play').innerHTML=`<div class="screenhead"><button class="iconbtn" id="exb" aria-label="Về chuỗi thử thách">←</button><div><div class="lbl">Vòng Extra · dạng đề thi</div><h2>Thử lửa Núi Cấm</h2></div></div>
  <div class="teach">${px('elder')}<div class="bubble">Vòng cuối dành cho Hổ đã hạ trùm phó bản. <b>15 câu mới</b>, mỗi câu trộn nhiều điểm ngữ pháp, khó dần tới câu cuối. Đúng <b>12/15</b> thì nhận <b>🪽 Đôi cánh Núi Cấm</b>.</div></div>
  <div class="box"><h3>Ba phần thi</h3><p>Câu 1–5: ${EXP[0]}<br>Câu 6–10: ${EXP[1]}, chạm vào phần gạch chân bị sai<br>Câu 11–15: ${EXP[2]}, cả 4 câu đều đúng ngữ pháp, phải xét nghĩa<br>${EXT} giây mỗi câu, không mất mạng.</p></div>
  ${e.best!=null?`<div class="box"><h3>Lần trước</h3><p>Lần gần nhất ${e.last}/15 · kỷ lục ${e.best}/15${e.wings?' · đã có Đôi cánh 🪽':''}</p></div>`:''}
  <div class="nextrow"><button class="btn full" id="exgo">Bắt đầu thử lửa</button></div>`;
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
 $('ch-play').innerHTML=`<div class="screenhead"><button class="iconbtn" id="exb" aria-label="Bỏ vòng extra">←</button><div><div class="lbl">Vòng Extra · Phần ${part+1}: ${EXP[part]}</div><h2>Câu ${k+1}/15</h2></div></div>
  <div class="vatrack">${EXS.list.map((_,j)=>`<i class="${j<k?(EXS.wrong.includes(j)?'x':'v'):j===k?'now':''}" style="--tc:${['var(--bronze)','var(--silver)','var(--gold)'][exPart(j)]}"></i>`).join('')}</div>
  <div class="progress"><span>${k>=10?'🔥 Câu phân loại':'Thử lửa Núi Cấm'}</span><span id="ch-sec">${EXT}s</span></div>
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
  <div class="lbl">Vòng Extra · ${sec} giây</div>
  <h2>${wings?'Như hổ thêm cánh!':'Lửa còn chưa tôi đủ'}</h2>
  <div class="vascore">${r}<small>/15</small></div>
  <p>${wings?(firstWings?'Em nhận <b>🪽 Đôi cánh Núi Cấm</b> và +100 ⭐. ':'Em vẫn giữ Đôi cánh Núi Cấm. '):'Cần đúng 12/15 để nhận Đôi cánh Núi Cấm. '}Kỷ lục: ${S.ex.best}/15.</p></div>
  <div class="box"><h3>Kết quả theo phần</h3>${rows}</div>
  ${miss?`<div class="box"><h3>Đáp án các câu em sai</h3>${miss}</div>`:''}
  <div class="box"><h3>📤 Mã kết quả</h3><p class="sendst" id="sendst">${sendNote()}</p><div class="copyrow"><input id="excode" readonly value="${esc(code)}" aria-label="Mã kết quả"><button class="btn ghost" id="excp" style="min-height:44px;padding:0 14px;font-size:1rem">Chép</button></div></div>
  <div class="homecta"><button class="btn full" id="exr">Thử lửa lần nữa</button><button class="btn ghost full" id="exl">Về chuỗi thử thách</button></div>`;
 $('exr').onclick=exIntro;
 report({che_do:'Vòng Extra',nhom:'EX',diem:r,tong:15,chi_tiet:(wings?'Đôi cánh · ':'')+'Sai câu: '+(EXS.wrong.map(j=>j+1).join(', ')||'không'),thoi_gian:sec,ma:code});$('exl').onclick=()=>show('chain');
 $('excp').onclick=()=>{const v=$('excode').value;try{navigator.clipboard.writeText(v).then(()=>toast('Đã chép mã kết quả.'),()=>{$('excode').select();toast('Em bấm giữ để chép mã nhé.')})}catch(e){$('excode').select();toast('Em bấm giữ để chép mã nhé.')}};
 window.scrollTo(0,0);
}
$('ex-open').onclick=exIntro;
$('mg-chain').onclick=()=>show('chain');$('mg-va').onclick=()=>show('pb');$('mg-ex').onclick=exIntro;

/* ================= PHÓ BẢN ================= */
const PBS=[
 {k:'PB1',n:'Đồi Tức Dụp',boss:'Dơi Hang Tức Dụp',spr:'bat',d:'Hang đá trên đồi, nơi bầy dơi canh giữ lỗi ngữ pháp.'},
 {k:'PB2',n:'Cánh đồng thốt nốt',boss:'Bù Nhìn Thốt Nốt',spr:'scare',d:'Giữa hàng thốt nốt Tri Tôn, bù nhìn bày bẫy câu sai.'},
 {k:'PB3',n:'Chợ nổi Long Xuyên',boss:'Ghe Ma Chợ Nổi',spr:'stork',d:'Sắp mở.'},
 {k:'PB4',n:'Búng Bình Thiên',boss:'Cá Lóc Khổng Lồ',spr:'stork',d:'Sắp mở.'},
 {k:'PB5',n:'Núi Ba Thê – Óc Eo',boss:'Tượng Đá Óc Eo',spr:'stork',d:'Sắp mở.'},
 {k:'PB6',n:'Cù lao Ông Hổ',boss:'Bóng Hổ Thử Thách',spr:'stork',d:'Sắp mở.'}
];
const PBT=120,PBHP=15,PBLIVES=5;
const WAVES=['Cơ bản','Trung cấp','Nâng cao'];
let PBR=null;
function pbState(){S.pb=S.pb||{};return S.pb}
function pbBuilt(i){return !!(D.pb&&D.pb[PBS[i].k])}
function pbOpen(i){return pbBuilt(i)&&(S.unlockAll||i===0||!!(pbState()[PBS[i-1].k]&&pbState()[PBS[i-1].k].win))}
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
   <div class="pbart">${px(p.spr==='bat'?'bat':p.spr==='scare'?'scare':'stork',false,built?null:{w:'#4A5A55',k:'#22302C',o:'#4A5A55',r:'#4A5A55',y:'#4A5A55'})}</div>
   <div class="pbinfo"><span class="lbl">Phó bản ${i+1}</span><b>${esc(p.n)}</b><small>Trùm: ${esc(p.boss)}</small><small class="pbst">${esc(status)}</small></div>
   <div class="pbbtns">${built?`<button class="btn ${open?'':'ghost'}" data-go="${i}">${open?'Vào':'🔒'}</button><button class="btn ghost" data-rank="${i}" aria-label="Bảng xếp hạng">🏆</button>`:''}</div></div>`}).join('');
 $('pb-list').querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const i=+b.dataset.go;if(!pbOpen(i)){toast(`Hạ ${PBS[i-1].n} trước để mở phó bản này.`);return}pbIntro(i)});
 $('pb-list').querySelectorAll('[data-rank]').forEach(b=>b.onclick=()=>pbRankScreen(+b.dataset.rank));
}
function pbIntro(i){
 const p=PBS[i],s=pbState()[p.k];
 $('ch-play').innerHTML=`<div class="screenhead"><button class="iconbtn" id="pbb" aria-label="Về danh sách phó bản">←</button><div><div class="lbl">Phó bản ${i+1}</div><h2>${esc(p.n)}</h2></div></div>
  <div class="pbhero">${px(p.spr==='bat'?'bat':p.spr==='scare'?'scare':'stork')}<div><b>${esc(p.boss)}</b><p>${esc(p.d)}</p></div></div>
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
  <div class="fighter hero" id="pb-hero">${px('cub')}</div><div class="fighter foe big ${PBR.k>=10?'rage':''}" id="pb-foe">${px(p.spr==='bat'?'bat':p.spr==='scare'?'scare':'stork')}</div></div>`;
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
 $('ch-play').innerHTML=`<div class="phase">${win?px('cub'):px(p.spr==='bat'?'bat':p.spr==='scare'?'scare':'stork')}
  <div class="lbl">${esc(p.n)} · ${sec} giây</div>
  <h2>${win?'Hạ gục '+esc(p.boss)+'!':'Em đã gục ngã'}</h2>
  ${win?`<div class="bigstars" style="color:var(--gold)">${stars(nstar)}</div>`:''}
  <div class="vascore">${r}<small>/15</small></div>
  <p>${win?(first?'+100 ⭐ thưởng lần đầu hạ trùm. ':''):`Hết ${PBLIVES} tim ở câu ${done}. Ôn lại các câu sai rồi phục thù nhé. `}Kỷ lục: ${st[p.k].best}/15.</p></div>
  <div class="box"><h3>🏆 Thứ hạng của em</h3><div id="pbmyrank"><p>${CFG.SCRIPT_URL?'Đang cập nhật bảng xếp hạng…':'Bảng xếp hạng cần kết nối máy nhận kết quả.'}</p></div></div>
  <div class="box"><h3>Kết quả theo đợt</h3>${rows}</div>
  ${miss?`<div class="box"><h3>Đáp án các câu em sai</h3>${miss}</div>`:''}
  <div class="box"><h3>📤 Mã kết quả</h3><p class="sendst" id="sendst">${sendNote()}</p><div class="copyrow"><input id="pbcode" readonly value="${esc(code)}" aria-label="Mã kết quả"><button class="btn ghost" id="pbcp" style="min-height:44px;padding:0 14px;font-size:1rem">Chép</button></div></div>
  <div class="homecta">${nx!==null&&win?`<button class="btn full" id="pbn">Phó bản tiếp: ${esc(PBS[nx].n)}</button>`:''}<button class="btn ${nx!==null&&win?'ghost':''} full" id="pbr">${win?'Đánh lại để lấy 3 sao':'Phục thù'}</button><button class="btn ghost full" id="pbl">Về danh sách phó bản</button></div>`;
 if($('pbn'))$('pbn').onclick=()=>pbIntro(nx);
 $('pbr').onclick=()=>pbIntro(PBR.i);$('pbl').onclick=()=>show('pb');
 $('pbcp').onclick=()=>{const v=$('pbcode').value;try{navigator.clipboard.writeText(v).then(()=>toast('Đã chép mã kết quả.'),()=>{$('pbcode').select();toast('Em bấm giữ để chép mã nhé.')})}catch(e){$('pbcode').select();toast('Em bấm giữ để chép mã nhé.')}};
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
function sendNote(){return CFG.SCRIPT_URL?'Đang gửi kết quả cho thầy cô…':'Chép mã này gửi thầy cô.'}
function report(o){
 if(!CFG.SCRIPT_URL)return;
 o=Object.assign({ten:S.name,lop:'',xp:S.xp,luc:new Date().toLocaleString('vi-VN')},o);
 const say=t=>{const el=document.getElementById('sendst');if(el)el.textContent=t};
 postResult(o).then(()=>say('✓ Đã tự gửi kết quả cho thầy cô. Em vẫn có thể chép mã bên dưới.'))
  .catch(()=>{const a=outbox();a.push(o);setOutbox(a);say('Chưa có mạng. Kết quả sẽ tự gửi khi em mở lại game lúc có mạng.')});
}
function flushOutbox(){if(!CFG.SCRIPT_URL)return;const a=outbox();if(!a.length)return;setOutbox([]);a.forEach(o=>postResult(o).catch(()=>{const b=outbox();b.push(o);setOutbox(b)}))}

/* ================= BOOT ================= */
flushOutbox();
show('home');
}
