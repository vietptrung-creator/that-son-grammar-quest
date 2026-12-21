/**
 * Thất Sơn Grammar Quest – máy chủ nhỏ gắn với Google Sheet "Kết quả học sinh".
 *  - Nhận kết quả từng lượt chơi            → tab KetQua
 *  - Lưu tiến độ của từng người chơi        → tab NguoiChoi (mỗi em một dòng, theo Mã Hổ)
 *  - Bảng xếp hạng phó bản, Anh Hùng Bảng   → chỉ trả họ tên và điểm
 *  - Đài quan sát của thầy (giaovien.html)  → phải đăng nhập
 * Tài khoản và mật khẩu của thầy nằm ở tab CaiDat của Sheet riêng tư này, KHÔNG ghi trong mã.
 * Sửa mã xong: Triển khai → Quản lý các tùy chọn triển khai → Sửa → Phiên bản mới → Triển khai.
 */
const TAB = 'KetQua', TAB_NC = 'NguoiChoi', TAB_CD = 'CaiDat';
const HEAD = ['Thời điểm nhận', 'Họ tên', 'Lớp', 'Chế độ', 'Nhóm', 'Điểm', 'Tổng', 'Chi tiết', 'Thời gian làm (giây)', 'XP', 'Mã kết quả'];
const HEAD_NC = ['Mã Hổ', 'Họ tên', 'XP', 'Màn đã qua', 'Ải đã qua', 'Phó bản đã hạ', 'Kỷ lục Đại chiến', 'Lỗi đang bám', 'Lưu lúc', 'Dữ liệu (máy tự ghi, đừng sửa)'];
const MAX_DIEM = { M: 5, A: 6, PB: 15, EX: 15 };
const HAN_PHIEN = 21600; // phiên đăng nhập của thầy: 6 giờ

/* ---------- tiện ích ---------- */
const clean = v => String(v == null ? '' : v).slice(0, 300).replace(/^[=+\-@]/, "'$&");
const chuan = v => String(v == null ? '' : v).trim().toLowerCase().replace(/\s+/g, ' ');
const json = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const kho = () => CacheService.getScriptCache();
function layTab(ten, head) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(ten);
  if (!sh) {
    sh = ss.insertSheet(ten);
    sh.appendRow(head);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, head.length).setFontWeight('bold');
  }
  return sh;
}
function caiDat() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB_CD), o = {};
  if (sh && sh.getLastRow() > 0) sh.getRange(1, 1, sh.getLastRow(), 2).getDisplayValues().forEach(r => { if (r[0]) o[String(r[0]).trim()] = String(r[1]).trim(); });
  return o;
}
function dongKetQua() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB);
  if (!sh || sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, 11).getValues();
}
function tenAn() { return (caiDat().an_khoi_bang || '').split(',').map(chuan).filter(Boolean); }

/* ---------- nhận dữ liệu ---------- */
function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents || '{}'); } catch (err) { return json({ loi: 'du_lieu' }); }
  switch (d.viec) {
    case 'dangnhap': return json(dangNhap(d));
    case 'dulieu': return json(duLieu(d));
    case 'thoat': if (d.phien) kho().remove('phien:' + d.phien); return json({ ok: true });
    case 'khoiphuc': return json(khoiPhuc(d));
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    if (d.viec !== 'luu') {
      layTab(TAB, HEAD).appendRow([
        new Date(), clean(d.ten), clean(d.lop), clean(d.che_do), clean(d.nhom),
        Number(d.diem) || 0, Number(d.tong) || 0, clean(d.chi_tiet),
        Number(d.thoi_gian) || '', Number(d.xp) || '', clean(d.ma)
      ]);
      kho().removeAll(['ah:tuan', 'ah:tong']);
    }
    if (d.hs) luuNguoiChoi(d.hs);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

/* ---------- lưu và khôi phục tiến độ ---------- */
const MA_HO = /^HO-[A-HJ-NP-Z2-9]{8}$/;
function timDong(sh, ma) {
  const n = sh.getLastRow() - 1;
  if (n < 1) return 0;
  const i = sh.getRange(2, 1, n, 1).getValues().findIndex(r => r[0] === ma);
  return i < 0 ? 0 : i + 2;
}
function luuNguoiChoi(h) {
  const ma = String(h.ma || ''), dl = JSON.stringify(h.dl || {});
  if (!MA_HO.test(ma) || !h.dl || dl.length > 45000) return;
  const sh = layTab(TAB_NC, HEAD_NC), dong = timDong(sh, ma), xp = Number(h.xp) || 0;
  if (dong && Number(sh.getRange(dong, 3).getValue()) > xp) return; // máy cũ không đè lên tiến độ mới hơn
  const row = [ma, clean(h.ten), xp, Number(h.man) || 0, Number(h.ai) || 0, Number(h.pb) || 0, h.ex == null ? '' : Number(h.ex) || 0, clean(h.loi), new Date(), dl];
  if (dong) sh.getRange(dong, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
}
function khoiPhuc(d) {
  const ma = String(d.ma || '').trim().toUpperCase();
  if (!MA_HO.test(ma)) return { loi: 'ma_sai' };
  const c = kho(), k = Number(c.get('kp') || 0);
  if (k > 60) return { loi: 'cho' };
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB_NC), dong = sh ? timDong(sh, ma) : 0;
  if (!dong) { c.put('kp', String(k + 1), 600); return { loi: 'khong_co' }; }
  const r = sh.getRange(dong, 1, 1, HEAD_NC.length).getValues()[0];
  try { return { ok: true, ma: ma, ten: String(r[1]), dl: JSON.parse(r[9]) }; } catch (err) { return { loi: 'hong' }; }
}

/* ---------- bảng xếp hạng (công khai: chỉ họ tên và điểm) ---------- */
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.ah) return json(anhHung(p.ah === 'tuan' ? 'tuan' : 'tong'));
  if (p.bxh) return json(bangPhoBan(String(p.bxh)));
  return ContentService.createTextOutput('Thất Sơn Grammar Quest: máy nhận kết quả đang chạy. Phiên bản 2.');
}
function bangPhoBan(nhom) {
  const best = {}, an = tenAn();
  dongKetQua().forEach(r => {
    if (String(r[3]) !== 'Phó bản' || String(r[4]) !== nhom) return;
    const ten = String(r[1]).trim(), key = chuan(ten);
    if (!ten || an.indexOf(key) >= 0) return;
    const diem = Number(r[5]) || 0, tg = Number(r[8]) || 99999, b = best[key];
    if (!b) best[key] = { ten: ten, diem: diem, tg: tg, luot: 1 };
    else { b.luot++; if (diem > b.diem || (diem === b.diem && tg < b.tg)) { b.diem = diem; b.tg = tg; b.ten = ten; } }
  });
  return { nhom: nhom, list: Object.keys(best).map(k => best[k]).sort((a, b) => b.diem - a.diem || a.tg - b.tg).slice(0, 100) };
}
function dauTuan() { // 0 giờ thứ Hai, giờ Việt Nam
  const vn = new Date(Date.now() + 7 * 3600000);
  return Date.UTC(vn.getUTCFullYear(), vn.getUTCMonth(), vn.getUTCDate() - (vn.getUTCDay() + 6) % 7) - 7 * 3600000;
}
/* Điểm Anh Hùng = cộng số câu đúng cao nhất ở từng màn, ải, phó bản và Đại chiến. Chơi lại một chỗ nhiều lần không được cộng thêm. */
function tinhAnhHung(rows, tu, an) {
  const hs = {};
  rows.forEach(r => {
    const t = r[0] instanceof Date ? r[0].getTime() : 0, nhom = String(r[4]);
    const m = /^(M(?:[1-9]|10)|A(?:0[1-9]|1[0-5])|PB[1-6]|EX)$/.exec(nhom);
    if (!m || t < tu) return;
    const loai = /^PB/.test(nhom) ? 'PB' : nhom === 'EX' ? 'EX' : nhom.charAt(0), diem = Number(r[5]) || 0;
    const ten = String(r[1]).trim(), key = chuan(ten);
    if (!ten || an.indexOf(key) >= 0 || diem < 0 || diem > MAX_DIEM[loai]) return;
    const h = hs[key] = hs[key] || { ten: ten, best: {}, luc: 0 };
    if (h.best[nhom] == null || diem > h.best[nhom]) { h.best[nhom] = diem; h.luc = Math.max(h.luc, t); }
  });
  return Object.keys(hs).map(k => {
    const b = hs[k].best, ks = Object.keys(b);
    return { ten: hs[k].ten, diem: ks.reduce((a, x) => a + b[x], 0), chang: ks.filter(x => b[x] > 0).length, luc: hs[k].luc };
  }).filter(x => x.diem > 0).sort((a, b) => b.diem - a.diem || a.luc - b.luc);
}
function anhHung(loai) {
  const c = kho(), co = c.get('ah:' + loai);
  if (co) return JSON.parse(co);
  const ds = tinhAnhHung(dongKetQua(), loai === 'tuan' ? dauTuan() : 0, tenAn());
  const o = { loai: loai, tong: ds.length, list: ds.slice(0, 100).map(x => ({ ten: x.ten, diem: x.diem, chang: x.chang })) };
  try { c.put('ah:' + loai, JSON.stringify(o), 300); } catch (err) {}
  return o;
}

/* ---------- Đài quan sát: đăng nhập và lấy dữ liệu ---------- */
function dangNhap(d) {
  const c = kho(), cd = caiDat();
  if (!cd.mat_khau) return { loi: 'chua_dat' };
  const sai = Number(c.get('sai') || 0);
  if (sai >= 8) return { loi: 'khoa' };
  if (chuan(d.tk) !== chuan(cd.tai_khoan || 'Lu') || String(d.mk || '') !== cd.mat_khau) {
    c.put('sai', String(sai + 1), 300);
    Utilities.sleep(1000);
    return { loi: 'sai' };
  }
  c.remove('sai');
  const phien = Utilities.getUuid() + Utilities.getUuid();
  c.put('phien:' + phien, '1', HAN_PHIEN);
  return { ok: true, phien: phien };
}
function duLieu(d) {
  const c = kho(), k = 'phien:' + String(d.phien || '');
  if (!d.phien || !c.get(k)) return { loi: 'het_phien' };
  c.put(k, '1', HAN_PHIEN);
  const an = tenAn();
  const rows = dongKetQua().slice(-8000).filter(r => an.indexOf(chuan(r[1])) < 0).map(r => [r[0] instanceof Date ? r[0].getTime() : 0, String(r[1]).trim(), String(r[3]), String(r[4]), Number(r[5]) || 0, Number(r[6]) || 0, String(r[7]), Number(r[8]) || 0]);
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB_NC);
  const nc = sh && sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 9).getValues().map(r => [String(r[0]), String(r[1]), Number(r[2]) || 0, Number(r[3]) || 0, Number(r[4]) || 0, Number(r[5]) || 0, r[6], String(r[7]), r[8] instanceof Date ? r[8].getTime() : 0]) : [];
  return { ok: true, rows: rows, nc: nc, luc: Date.now() };
}
