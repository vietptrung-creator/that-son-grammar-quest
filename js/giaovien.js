/* Đài quan sát Núi Cấm: trang của thầy cô. Dữ liệu chỉ tải về sau khi máy chủ Google kiểm tra đăng nhập. */
(function(){
const URL_=(window.TSGQ_CONFIG||{}).SCRIPT_URL,L=window.TSGQ_LEVELS,$=id=>document.getElementById(id),KEY='tsgq-gv';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').trim().toLowerCase().replace(/\s+/g,' ');
const bare=s=>norm(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
const DAY=864e5,pct=(a,b)=>b?Math.round(a/b*100):0;
const PB=['Đồi Tức Dụp','Cánh đồng thốt nốt','Chợ nổi Long Xuyên','Búng Bình Thiên','Núi Ba Thê – Óc Eo','Ngã ba sông Vàm Nao'];
let AI={},DATA=null,HS=[],PER=7,SORT=['last',-1],ALLSTG=false,phien='';
try{phien=sessionStorage.getItem(KEY)||''}catch(e){}
fetch('data/bikip.json').then(r=>r.json()).then(a=>{a.forEach(x=>{AI[x.nhom]=x.ten});if(DATA)draw()}).catch(()=>{});
const order=k=>k==='EX'?999:k[0]==='M'?+k.slice(1):k[0]==='A'?100+ +k.slice(1):200+ +k.slice(2);
function stage(k){let m;
 if(k==='EX')return 'Đại chiến Vồ Bồ Hong';
 if(m=/^M(\d+)$/.exec(k)){const x=L[m[1]-1];return x?`Màn ${m[1]} · ${x.g}`:k}
 if(m=/^A(\d+)$/.exec(k))return `Ải ${+m[1]}`+(AI[k]?' · '+AI[k]:'');
 if(m=/^PB(\d)$/.exec(k))return `Phó bản ${m[1]} · ${PB[m[1]-1]||''}`;
 return k}
const errOf=c=>{const [n,i]=c.split('.').map(Number);return L[n-1]&&L[n-1].err[i-1]};
function errs(ct){const m=/lỗi ([\d.:,\s]+)/.exec(ct),o={};if(m)m[1].split(',').forEach(x=>{const y=/^\s*(\d+\.\d):(\d+)/.exec(x);if(y&&errOf(y[1]))o[y[1]]=(o[y[1]]||0)+ +y[2]});return o}
const lost=r=>/^thua/i.test(r.ct);
const dt=t=>t?new Date(t).toLocaleString('vi-VN',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'–';
function ago(t){if(!t)return '–';const d=Math.floor((day0(Date.now())-day0(t))/DAY+.5);return d<=0?'Hôm nay':d===1?'Hôm qua':d+' ngày trước'}
function day0(t){const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()}

/* ---------- kết nối ---------- */
function goi(o){return fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(o)}).then(r=>r.json())}
const LOI={sai:'Tài khoản hoặc mật khẩu chưa đúng.',khoa:'Nhập sai quá nhiều lần. Chờ 5 phút rồi thử lại.',chua_dat:'Chưa đặt mật khẩu. Mở file kết quả học sinh trên Drive, tab CaiDat, gõ mật khẩu vào ô vàng.',het_phien:'Phiên đăng nhập đã hết. Đăng nhập lại nhé.'};
function gate(msg){phien='';try{sessionStorage.removeItem(KEY)}catch(e){}DATA=null;HS=[];if($('dlg').open)$('dlg').close();$('dbd').innerHTML=$('tb').innerHTML='';$('dash').hidden=true;$('gate').hidden=false;$('lg-say').textContent=msg||''}
$('lg').onsubmit=e=>{e.preventDefault();const b=$('lg-go');if(b.disabled)return;b.disabled=true;$('lg-say').textContent='Đang kiểm tra…';
 goi({viec:'dangnhap',tk:$('lg-u').value,mk:$('lg-p').value}).then(d=>{$('lg-p').value='';if(!d.ok){$('lg-say').textContent=LOI[d.loi]||'Chưa đăng nhập được, thử lại nhé.';return}
  phien=d.phien;try{sessionStorage.setItem(KEY,phien)}catch(e){}return load()}).catch(()=>{$('lg-say').textContent='Chưa kết nối được. Kiểm tra mạng rồi thử lại.'}).finally(()=>{b.disabled=false})};
function load(){const b=$('re');b.disabled=true;b.textContent='Đang tải…';
 return goi({viec:'dulieu',phien}).then(d=>{if(!d.ok){gate(LOI[d.loi]||'');return}
  DATA=d;DATA.rows=d.rows.map(r=>({t:r[0],ten:r[1],cd:r[2],k:r[3],d:r[4],tong:r[5],ct:r[6],s:r[7]})).filter(r=>r.ten&&/^(M([1-9]|10)|A(0[1-9]|1[0-5])|PB[1-6]|EX)$/.test(r.k)&&r.tong>0&&r.d<=r.tong);
  $('gate').hidden=true;$('dash').hidden=false;$('lg-say').textContent='';$('upd').textContent='Cập nhật lúc '+new Date(d.luc).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'});draw()})
 .catch(()=>{if(DATA)$('upd').textContent='Chưa tải được dữ liệu mới. Kiểm tra mạng rồi bấm Làm mới.';else $('lg-say').textContent='Chưa tải được dữ liệu. Thử lại nhé.'})
 .finally(()=>{b.disabled=false;b.textContent='Làm mới'})}
$('re').onclick=load;$('out').onclick=()=>{goi({viec:'thoat',phien}).catch(()=>{});gate('Đã thoát.')};

/* ---------- gom theo học sinh ---------- */
function group(rows){const o={};
 rows.forEach(r=>{const k=norm(r.ten),h=o[k]=o[k]||{key:k,ten:r.ten,rows:[],d:0,tong:0,best:{},st:{},err:{},last:0};
  h.rows.push(r);h.d+=r.d;h.tong+=r.tong;h.last=Math.max(h.last,r.t);h.best[r.k]=Math.max(h.best[r.k]||0,r.d);
  const s=h.st[r.k]=h.st[r.k]||{n:0,d:0,tong:0,best:0,max:r.tong,thua:0};s.n++;s.d+=r.d;s.tong+=r.tong;s.best=Math.max(s.best,r.d);if(lost(r))s.thua++;
  Object.entries(errs(r.ct)).forEach(([c,n])=>h.err[c]=(h.err[c]||0)+n)});
 return Object.values(o).map(h=>{h.n=h.rows.length;h.p=pct(h.d,h.tong);h.diem=Object.values(h.best).reduce((a,b)=>a+b,0);h.chang=Object.keys(h.best).length;return h})}
const inPer=t=>!PER||t>=day0(Date.now())-(PER-1)*DAY;
function nc(key){return DATA.nc.filter(x=>norm(x[1])===key).sort((a,b)=>b[8]-a[8])}
function reasons(h,all){const a=[];
 if(h.n>=2&&h.p<50)a.push(`đúng ${h.p}% số câu`);
 Object.entries(h.st).forEach(([k,s])=>{if(s.thua>=3&&s.thua===s.n)a.push(`thua ${s.thua} lần ở ${stage(k).split(' · ')[0]}, chưa qua được`)});
 const idle=Math.floor((Date.now()-all.last)/DAY);if(idle>=7)a.push(`${idle} ngày chưa chơi lại`);
 return a}

/* ---------- vẽ ---------- */
function draw(){
 const q=bare($('q').value),all=group(DATA.rows),allBy=Object.fromEntries(all.map(h=>[h.key,h]));
 const rows=DATA.rows.filter(r=>inPer(r.t)&&(!q||bare(r.ten).includes(q)));HS=group(rows);
 document.querySelectorAll('#per button').forEach(b=>{const on=+b.dataset.d===PER;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 const cur=Object.fromEntries(HS.map(h=>[h.key,h]));
 const need=all.filter(h=>!q||bare(h.ten).includes(q)).map(h=>({h,r:reasons(cur[h.key]||Object.assign({},h,{n:0,st:{}}),h)})).filter(x=>x.r.length).sort((a,b)=>b.r.length-a.r.length||a.h.p-b.h.p);
 const sd=rows.reduce((a,r)=>a+r.d,0),st=rows.reduce((a,r)=>a+r.tong,0);
 $('tiles').innerHTML=[[HS.length,'học sinh có chơi'],[rows.length,'lượt chơi'],[st?pct(sd,st)+'%':'–','số câu trả lời đúng'],[need.length,'em cần kèm thêm']].map(x=>`<div class="tile"><b>${x[0]}</b><span class="mut">${x[1]}</span></div>`).join('');
 /* lỗi */
 const E={};HS.forEach(h=>Object.entries(h.err).forEach(([c,n])=>{const e=E[c]=E[c]||{n:0,hs:0};e.n+=n;e.hs++}));
 const el=Object.entries(E).sort((a,b)=>b[1].n-a[1].n||b[1].hs-a[1].hs).slice(0,8),mx=el.length?el[0][1].n:1;
 $('errs').innerHTML=el.length?`<div class="bars">${el.map(([c,e])=>{const x=errOf(c);return `<div class="bar" data-tip="${esc(`${x[0]}: ${e.n} lần, ${e.hs} em. ${L[c.split('.')[0]-1].g}`)}"><span class="nm">${esc(x[0])}</span><span class="v">${e.n} lần · ${e.hs} em</span><span class="t"><i style="width:${e.n/mx*100}%"></i></span><small><s>${esc(x[1])}</s> → <em>${esc(x[2])}</em></small></div>`}).join('')}</div>`:'<p class="mut">Chưa có số liệu. Khi các em đánh trùm ở bản đồ 10 màn, lỗi sẽ hiện ở đây.</p>';
 /* chặng */
 const G={};rows.forEach(r=>{const g=G[r.k]=G[r.k]||{d:0,t:0,n:0,hs:new Set()};g.d+=r.d;g.t+=r.tong;g.n++;g.hs.add(norm(r.ten))});
 const gl=Object.entries(G).map(([k,g])=>({k,p:pct(g.d,g.t),n:g.n,hs:g.hs.size})).sort((a,b)=>a.p-b.p||order(a.k)-order(b.k));
 $('stg').innerHTML=gl.length?`<div class="bars">${(ALLSTG?gl:gl.slice(0,8)).map(g=>`<div class="bar acc" data-tip="${esc(`${stage(g.k)}: đúng ${g.p}%, ${g.n} lượt của ${g.hs} em`)}"><span class="nm">${esc(stage(g.k))}</span><span class="v">${g.p}%</span><span class="t"><i style="width:${g.p}%"></i></span><small>${g.n} lượt · ${g.hs} em</small></div>`).join('')}</div>${gl.length>8?`<button class="link" id="mst">${ALLSTG?'Thu gọn':`Xem cả ${gl.length} chặng`}</button>`:''}`:'<p class="mut">Chưa có lượt chơi nào trong khoảng này.</p>';
 if($('mst'))$('mst').onclick=()=>{ALLSTG=!ALLSTG;draw()};
 /* cần kèm */
 $('need').innerHTML=need.length?need.map(x=>`<button data-hs="${esc(x.h.key)}"><b>${esc(x.h.ten)}</b><span>${esc(x.r.join(' · '))}</span></button>`).join(''):'<p class="mut">Chưa có em nào cần chú ý.</p>';
 /* 14 ngày */
 const t0=day0(Date.now()),ds=Array.from({length:14},(_,i)=>{const d=new Date(t0);d.setDate(d.getDate()-13+i);return{t:d.getTime(),d,n:0,hs:new Set()}});
 DATA.rows.filter(r=>!q||bare(r.ten).includes(q)).forEach(r=>{const x=ds.find(d=>d.t===day0(r.t));if(x){x.n++;x.hs.add(norm(r.ten))}});
 const dm=Math.max(1,...ds.map(d=>d.n));$('dsum').textContent=`${ds.reduce((a,d)=>a+d.n,0)} lượt, cao nhất ${dm===1&&!ds.some(d=>d.n)?0:dm} lượt một ngày.`;
 $('days').innerHTML=`<div class="days">${ds.map(d=>`<div class="day" data-tip="${d.d.getDate()}/${d.d.getMonth()+1}: ${d.n} lượt, ${d.hs.size} em">${d.n||''}${d.n?`<i style="height:${d.n/dm*82}%"></i>`:''}</div>`).join('')}</div><div class="dl">${ds.map((d,i)=>`<span>${(13-i)%2?'':d.d.getDate()+'/'+(d.d.getMonth()+1)}</span>`).join('')}</div>`;
 table();
 document.querySelectorAll('[data-hs]').forEach(b=>b.onclick=()=>detail(b.dataset.hs));
}
const COL=[['ten','Họ tên'],['n','Lượt chơi'],['p','Câu đúng'],['chang','Chặng đã chơi'],['diem','Điểm Anh Hùng'],['last','Chơi gần nhất']];
function table(){
 const [k,dir]=SORT,a=HS.slice().sort((x,y)=>(k==='ten'?x.ten.localeCompare(y.ten,'vi'):x[k]-y[k])*dir||x.ten.localeCompare(y.ten,'vi'));
 $('th').innerHTML=COL.map(c=>`<th aria-sort="${c[0]===k?(dir>0?'ascending':'descending'):'none'}"><button class="${c[0]===k?'on':''}" data-c="${c[0]}">${c[1]}${c[0]===k?(dir>0?' ▲':' ▼'):''}</button></th>`).join('');
 $('tb').innerHTML=a.map(h=>`<tr><td><button data-hs="${esc(h.key)}">${esc(h.ten)}</button></td><td>${h.n}</td><td>${h.p}%</td><td>${h.chang}</td><td>${h.diem}</td><td>${ago(h.last)}</td></tr>`).join('');
 $('none').hidden=!!a.length;
 $('th').querySelectorAll('button').forEach(b=>b.onclick=()=>{SORT=[b.dataset.c,b.dataset.c===k?-dir:b.dataset.c==='ten'?1:-1];table()});
 $('tb').querySelectorAll('[data-hs]').forEach(b=>b.onclick=()=>detail(b.dataset.hs));
}
/* ---------- từng em ---------- */
function split(h){const a=Object.entries(h.st).map(([k,s])=>({k,p:pct(s.best,s.max),s}));
 return{manh:a.filter(x=>x.p>=80).sort((x,y)=>y.p-x.p||order(y.k)-order(x.k)),yeu:a.filter(x=>x.p<60).sort((x,y)=>x.p-y.p)}}
function nhanxet(h){const {manh,yeu}=split(h),e=Object.entries(h.err).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>errOf(x[0]));const o=[];
 o.push(`Em ${h.ten} đã chơi ${h.n} lượt ở ${h.chang} chặng, trả lời đúng ${h.p}% số câu.`);
 if(manh.length)o.push('Làm tốt: '+manh.slice(0,3).map(x=>`${stage(x.k)} (${x.s.best}/${x.s.max})`).join('; ')+'.');
 if(yeu.length)o.push('Cần luyện thêm: '+yeu.slice(0,3).map(x=>`${stage(x.k)} (cao nhất ${x.s.best}/${x.s.max})`).join('; ')+'.');
 if(e.length)o.push('Lỗi hay gặp: '+e.map(x=>`${x[0].charAt(0).toLowerCase()+x[0].slice(1)} (câu đúng: ${x[2]})`).join('; ')+'.');
 const todo=[...new Set(Object.entries(h.err).sort((a,b)=>b[1]-a[1]).slice(0,3).flatMap(x=>L[x[0].split('.')[0]-1].ai))].slice(0,3);
 if(todo.length)o.push('Nên làm tiếp: '+todo.map(n=>stage('A'+String(n).padStart(2,'0'))).join('; ')+'.');
 else if(!Object.keys(h.st).some(k=>/^[MA]/.test(k)))o.push('Em mới chơi phó bản. Nên đi từ Màn 1 trên bản đồ để biết mình hay dính lỗi nào.');
 return o.join('\n')}
function detail(key){
 const h=group(DATA.rows).find(x=>x.key===key);if(!h)return;const c=nc(key),nx=nhanxet(h);
 const er=Object.entries(h.err).sort((a,b)=>b[1]-a[1]).slice(0,8),mx=er.length?er[0][1]:1;
 const st=Object.entries(h.st).sort((a,b)=>order(a[0])-order(b[0]));
 $('dn').textContent=h.ten;
 $('dbd').innerHTML=`<div><h3>Nhận xét gợi ý</h3><p class="note">${esc(nx)}</p><button class="link" id="cp">Chép nhận xét</button></div>
  <div><h3>Kết quả từng chặng</h3><div class="bars">${st.map(([k,s])=>`<div class="bar acc"><span class="nm">${esc(stage(k))}</span><span class="v">${s.best}/${s.max}</span><span class="t"><i style="width:${pct(s.best,s.max)}%"></i></span><small>${s.n} lượt · trung bình đúng ${pct(s.d,s.tong)}%${s.thua?` · thua ${s.thua} lượt`:''}</small></div>`).join('')}</div></div>
  <div><h3>Lỗi hay gặp</h3>${er.length?`<div class="bars">${er.map(([c,n])=>{const x=errOf(c);return `<div class="bar"><span class="nm">${esc(x[0])}</span><span class="v">${n} lần</span><span class="t"><i style="width:${n/mx*100}%"></i></span><small><s>${esc(x[1])}</s> → <em>${esc(x[2])}</em></small></div>`}).join('')}</div>`:'<p class="mut">Chưa có số liệu lỗi. Em cần đánh trùm trên bản đồ 10 màn.</p>'}</div>
  <div><h3>Các lượt chơi</h3><div class="hist tw"><table><thead><tr><th>Chặng</th><th>Điểm</th><th>Thời gian làm</th><th>Lúc</th></tr></thead><tbody>${h.rows.slice().sort((a,b)=>b.t-a.t).slice(0,60).map(r=>`<tr><td>${esc(stage(r.k).split(' · ')[0])}</td><td>${r.d}/${r.tong}</td><td>${r.s?(r.s>=60?Math.floor(r.s/60)+' phút '+r.s%60+' giây':r.s+' giây'):'–'}</td><td>${dt(r.t)}</td></tr>`).join('')}</tbody></table></div></div>
  ${c.length?`<div><h3>Mã Hổ</h3><p class="mut">Đưa lại cho em khi em đổi máy hoặc quên mã.</p>${c.slice(0,5).map(x=>`<p><span class="maho">${esc(x[0])}</span> · ${x[2]} XP · ${x[3]}/10 màn, ${x[4]}/15 ải, ${x[5]}/6 phó bản · lưu ${dt(x[8])}</p>`).join('')}</div>`:''}`;
 $('cp').onclick=()=>{const b=$('cp');navigator.clipboard.writeText(nx).then(()=>{b.textContent='Đã chép'},()=>{b.textContent='Chưa chép được, hãy bôi đen rồi chép'})};
 $('dlg').showModal();$('dlg').scrollTop=0;
}
$('dx').onclick=()=>$('dlg').close();$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
document.querySelectorAll('#per button').forEach(b=>b.onclick=()=>{PER=+b.dataset.d;draw()});$('q').oninput=()=>{if(DATA)draw()};
$('csv').onclick=()=>{const c=v=>{v=String(v);if(/^[=+\-@\t]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'};
 const rows=[['Họ tên','Lượt chơi','Tỉ lệ đúng (%)','Chặng đã chơi','Điểm Anh Hùng','Chơi gần nhất','Nhận xét'],...HS.slice().sort((a,b)=>a.ten.localeCompare(b.ten,'vi')).map(h=>[h.ten,h.n,h.p,h.chang,h.diem,dt(h.last),nhanxet(h).replace(/\n/g,' ')])];
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(c).join(',')).join('\r\n')],{type:'text/csv'}));a.download='bang-diem-that-son.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
/* chú thích khi rê chuột */
document.addEventListener('pointermove',e=>{const t=e.target.closest&&e.target.closest('[data-tip]'),p=$('tip');if(!t){p.hidden=true;return}p.textContent=t.dataset.tip;p.hidden=false;p.style.left=Math.min(e.clientX+14,innerWidth-p.offsetWidth-8)+'px';p.style.top=Math.min(e.clientY+16,innerHeight-p.offsetHeight-8)+'px'});
if(phien)load();
})();
