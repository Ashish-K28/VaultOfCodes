function doGet() {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const rows = sheet.getDataRange().getValues();
    if (!rows || rows.length <= 1) return json({ status: 'success', data: [] });

    const headers = rows[0].map((header) => String(header).trim());
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const data = rows.slice(1).filter((row) => row.some((cell) => cell !== '' && cell !== null)).map((row) => {
      const item = {};
      headers.forEach((header, index) => {
        let value = row[index];
        if (value instanceof Date) value = Utilities.formatDate(value, Session.getScriptTimeZone(), 'yyyy-MM-dd');
        item[header] = value == null ? '' : String(value).trim();
      });
      return item;
    }).filter((item) => {
      if (item.status.toLowerCase() !== 'active') return false;
      if (!item.deadline) return true;
      const deadline = new Date(item.deadline);
      deadline.setHours(23, 59, 59, 999);
      return Number.isNaN(deadline.getTime()) || deadline >= today;
    }).map((item) => ({ ...item, featured: item.featured.toLowerCase() === 'true' }));

    return json({ status: 'success', count: data.length, data });
  } catch (error) {
    return json({ status: 'error', message: error.toString() });
  }
}

function json(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}
