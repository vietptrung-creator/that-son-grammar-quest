/* Nạp câu hỏi: ưu tiên Google Sheet, thiếu hoặc lỗi thì dùng bộ mặc định trong data/ */
(function(){
const CFG=window.TSGQ_CONFIG||{};
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const md=s=>E(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const T=s=>String(s==null?'':s).trim();

function parseCSV(text){
 const out=[];let row=[],f='',q=false;
 for(let i=0;i<text.length;i++){const c=text[i];
  if(q){if(c==='"'){if(text[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
  else if(c==='"')q=true;
  else if(c===','){row.push(f);f=''}
  else if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(f);out.push(row);row=[];f=''}
  else f+=c}
 if(f!==''||row.length){row.push(f);out.push(row)}
 const head=(out.shift()||[]).map(h=>T(h));
 return out.filter(r=>r.some(x=>T(x))).map(r=>Object.fromEntries(head.map((h,i)=>[h,T(r[i])])));
}
async function sheetTab(name){
 const url=`https://docs.google.com/spreadsheets/d/${CFG.SHEET_ID}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(name)}&t=${Date.now()}`;
 const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error('sheet '+r.status);
 return parseCSV(await r.text());
}
const ok=r=>r&&T(r.cau_hoi)&&T(r.dap_an_dung);
const mcOk=r=>ok(r)&&T(r.sai_1)&&T(r.sai_2)&&T(r.sai_3);
function errParts(s){
 const p=[];let n=0;String(s).split(/(\[[^\]]+\])/).forEach(x=>{if(!x)return;if(/^\[.*\]$/.test(x)){p.push([x.slice(1,-1)]);n++}else p.push(x)});
 return n===4?p:null;
}

function build(rows,bk){
 const g=k=>rows.filter(r=>T(r.nhom).toUpperCase()===k);
 const D={};
 /* 10 màn trên bản đồ: M1 … M10, mỗi màn 10 câu luyện + 5 câu trùm, mã lỗi B1–B6 của riêng màn đó */
 const cd=x=>{const m=/([1-6])\s*$/.exec(T(x));return m?+m[1]:1};
 const toMap=r=>{
  if(T(r.dang).toLowerCase()==='err'){const parts=errParts(r.cau_hoi),a='ABCD'.indexOf(T(r.dap_an_dung).toUpperCase());
   return parts&&a>=0&&ok(r)?{k:'err',p:parts,a,fix:r.sai_1,ok:r.giai_thich,c:cd(r.ma_loi_1),boss:T(r.vong).toLowerCase()==='trum'}:null}
  return mcOk(r)?{k:'mc',q:r.cau_hoi,ok:r.giai_thich,boss:T(r.vong).toLowerCase()==='trum',
   o:[[r.dap_an_dung,0],[r.sai_1,cd(r.ma_loi_1),r.phan_hoi_1],[r.sai_2,cd(r.ma_loi_2),r.phan_hoi_2],[r.sai_3,cd(r.ma_loi_3),r.phan_hoi_3]]}:null;
 };
 D.maps=[];
 for(let n=1;n<=10;n++){
  const q=g('M'+n).map(toMap).filter(Boolean),b=bk.find(x=>T(x.nhom).toUpperCase()==='M'+n);
  const lu=q.filter(x=>!x.boss),tr=q.filter(x=>x.boss);
  D.maps.push(b&&lu.length>=10&&tr.length>=5?{q:[...lu,...tr],nl:lu.length,ten:T(b.ten),r:T(b.cong_thuc).split('||').map(x=>md(T(x))).filter(Boolean),eg:md(b.vi_du)}:null);
 }
 /* 15 ải */
 const chain=[];
 for(let i=0;i<15;i++){
  const k='A'+String(i+1).padStart(2,'0'),b=bk.find(x=>T(x.nhom).toUpperCase()===k),qs=g(k).filter(mcOk);
  if(!b||qs.length<6){chain.push(null);continue}
  chain.push({t:i<5?'b':i<10?'m':'a',n:T(b.ten),r:T(b.cong_thuc).split('||').map(x=>md(T(x))).filter(Boolean),eg:md(b.vi_du),
   q:qs.map(r=>[r.cau_hoi,r.giai_thich,r.dap_an_dung,r.sai_1,r.phan_hoi_1,r.sai_2,r.phan_hoi_2,r.sai_3,r.phan_hoi_3])});
 }
 D.chain=chain;
 /* Vòng Extra */
 const ex={};
 ['p1','p2','p3'].forEach(p=>{
  const items=g('EX').filter(r=>T(r.vong).toLowerCase()===p).map(r=>{
   if(T(r.dang).toLowerCase()==='err'){const parts=errParts(r.cau_hoi),a='ABCD'.indexOf(T(r.dap_an_dung).toUpperCase());
    return parts&&a>=0&&ok(r)?{k:'err',p:parts,a,fix:r.sai_1,ok:r.giai_thich}:null}
   return mcOk(r)?{k:'mc',q:r.cau_hoi,ok:r.giai_thich,o:[[r.dap_an_dung,''],[r.sai_1,r.phan_hoi_1],[r.sai_2,r.phan_hoi_2],[r.sai_3,r.phan_hoi_3]]}:null;
  }).filter(Boolean);
  ex[p]=items.length>=5?items:null;
 });
 D.ex=ex;
 /* Phó bản */
 const toItem=r=>{
  if(T(r.dang).toLowerCase()==='err'){const parts=errParts(r.cau_hoi),a='ABCD'.indexOf(T(r.dap_an_dung).toUpperCase());
   return parts&&a>=0&&ok(r)?{k:'err',p:parts,a,fix:r.sai_1,ok:r.giai_thich}:null}
  return mcOk(r)?{k:'mc',q:r.cau_hoi,ok:r.giai_thich,o:[[r.dap_an_dung,''],[r.sai_1,r.phan_hoi_1],[r.sai_2,r.phan_hoi_2],[r.sai_3,r.phan_hoi_3]]}:null;
 };
 const pb={};
 for(let i=1;i<=6;i++){
  const k='PB'+i,rs=g(k),by=v=>rs.filter(r=>T(r.vong).toLowerCase()===v).map(toItem).filter(Boolean);
  const co=by('co').filter(x=>x.k==='mc'),tr=by('trung'),cao=by('cao').filter(x=>x.k==='mc');
  const tmc=tr.filter(x=>x.k==='mc'),terr=tr.filter(x=>x.k==='err');
  pb[k]=co.length>=5&&cao.length>=5&&tmc.length>=2&&terr.length>=2&&tmc.length+terr.length>=5?{co,tmc,terr,cao}:null;
 }
 D.pb=pb;
 return D;
}

window.loadData=async function(){
 const [lr,lb]=await Promise.all([fetch('data/cauhoi.json').then(r=>r.json()),fetch('data/bikip.json').then(r=>r.json())]);
 const L=build(lr,lb);let S=null,src='mặc định';
 if(CFG.SHEET_ID){try{const [sr,sb]=await Promise.all([sheetTab('CauHoi'),sheetTab('BiKip')]);S=build(sr,sb);src='Google Sheet'}catch(e){console.warn('Không đọc được Google Sheet, dùng bộ câu mặc định.',e)}}
 const D={source:src};
 D.maps=L.maps.map((m,i)=>(S&&S.maps[i])||m);
 D.chain=L.chain.map((c,i)=>(S&&S.chain[i])||c);
 D.ex={};['p1','p2','p3'].forEach(p=>D.ex[p]=(S&&S.ex[p])||L.ex[p]);
 D.pb={};for(let i=1;i<=6;i++){const k='PB'+i;D.pb[k]=(S&&S.pb[k])||L.pb[k]||null}
 return D;
};
})();
