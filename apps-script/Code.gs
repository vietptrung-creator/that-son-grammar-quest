/**
 * Thất Sơn Grammar Quest – máy nhận kết quả học sinh.
 * Dán toàn bộ đoạn này vào Apps Script của file Google Sheet "Kết quả học sinh",
 * rồi Triển khai → Ứng dụng web (Thực thi với tư cách: Tôi · Ai có quyền truy cập: Bất kỳ ai).
 */
const TAB = 'KetQua';
const HEAD = ['Thời điểm nhận', 'Họ tên', 'Lớp', 'Chế độ', 'Nhóm', 'Điểm', 'Tổng', 'Chi tiết', 'Thời gian làm (giây)', 'XP', 'Mã kết quả'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(TAB);
    if (!sh) {
      sh = ss.insertSheet(TAB);
      sh.appendRow(HEAD);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, HEAD.length).setFontWeight('bold');
    }
    const d = JSON.parse(e.postData.contents || '{}');
    const clean = v => String(v == null ? '' : v).slice(0, 300).replace(/^[=+\-@]/, "'$&");
    sh.appendRow([
      new Date(), clean(d.ten), clean(d.lop), clean(d.che_do), clean(d.nhom),
      Number(d.diem) || 0, Number(d.tong) || 0, clean(d.chi_tiet),
      Number(d.thoi_gian) || '', Number(d.xp) || '', clean(d.ma)
    ]);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

/** Bảng xếp hạng phó bản: ?bxh=PB1 → điểm cao nhất của mỗi học sinh (chỉ họ tên, điểm, thời gian). */
function doGet(e) {
  const nhom = e && e.parameter && e.parameter.bxh;
  if (!nhom) return ContentService.createTextOutput('Thất Sơn Grammar Quest: máy nhận kết quả đang chạy.');
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB);
  const best = {};
  if (sh && sh.getLastRow() > 1) {
    const rows = sh.getRange(2, 1, sh.getLastRow() - 1, 9).getValues();
    rows.forEach(r => {
      if (String(r[3]) !== 'Phó bản' || String(r[4]) !== nhom) return;
      const ten = String(r[1]).trim(); if (!ten) return;
      const key = ten.toLowerCase().replace(/\s+/g, ' ');
      const diem = Number(r[5]) || 0, tg = Number(r[8]) || 99999;
      const b = best[key];
      if (!b) best[key] = { ten: ten, diem: diem, tg: tg, luot: 1 };
      else { b.luot++; if (diem > b.diem || (diem === b.diem && tg < b.tg)) { b.diem = diem; b.tg = tg; b.ten = ten; } }
    });
  }
  const list = Object.keys(best).map(k => best[k]).sort((a, b) => b.diem - a.diem || a.tg - b.tg).slice(0, 100);
  return ContentService.createTextOutput(JSON.stringify({ nhom: nhom, list: list }))
    .setMimeType(ContentService.MimeType.JSON);
}
