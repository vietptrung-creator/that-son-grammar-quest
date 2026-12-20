/**
 * Thất Sơn Grammar Quest – máy nhận kết quả học sinh.
 * Dán toàn bộ đoạn này vào Apps Script của file Google Sheet "Kết quả học sinh",
 * rồi Triển khai → Ứng dụng web (Thực thi với tư cách: Tôi · Ai có quyền truy cập: Bất kỳ ai).
 */
const TAB = 'KetQua';
const HEAD = ['Thời điểm nhận', 'Họ tên', 'Môn phái', 'Chế độ', 'Nhóm', 'Điểm', 'Tổng', 'Chi tiết', 'Thời gian làm (giây)', 'XP', 'Mã kết quả'];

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

function doGet() {
  return ContentService.createTextOutput('Thất Sơn Grammar Quest: máy nhận kết quả đang chạy.');
}
