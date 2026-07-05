function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

function escapeCsvCell(value) {
  const str = String(value ?? '')
  if (/[;"\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

// CSV с разделителем ";" и BOM — открывается в Excel с корректной кириллицей.
export function exportCSV(filename, headers, rows) {
  const lines = [headers, ...rows].map((row) => row.map(escapeCsvCell).join(';'))
  const csv = String.fromCharCode(0xfeff) + lines.join('\r\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  triggerDownload(blob, filename)
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

// Excel-совместимый файл (.xls) на основе HTML-таблицы, которую Excel
// открывает как полноценную книгу — без сторонних библиотек парсинга бинарных форматов.
export function exportExcel(filename, sheetTitle, summaryRows, headers, rows) {
  const summaryHtml = summaryRows
    .map(
      ([label, value]) =>
        `<tr><td style="font-weight:bold;padding:4px 10px;">${escapeHtml(label)}</td><td style="padding:4px 10px;">${escapeHtml(value)}</td></tr>`,
    )
    .join('')

  const headerHtml = `<tr>${headers
    .map((h) => `<th style="background:#4f46e5;color:#ffffff;padding:6px 10px;text-align:left;">${escapeHtml(h)}</th>`)
    .join('')}</tr>`

  const rowsHtml = rows
    .map(
      (row) =>
        `<tr>${row
          .map((cell) => `<td style="padding:6px 10px;border:1px solid #e2e8f0;">${escapeHtml(cell)}</td>`)
          .join('')}</tr>`,
    )
    .join('')

  const html = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="UTF-8">
<!--[if gte mso 9]><xml>
<x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet>
<x:Name>${escapeHtml(sheetTitle)}</x:Name>
<x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions>
</x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook>
</xml><![endif]-->
</head>
<body>
<h2>${escapeHtml(sheetTitle)}</h2>
<table>${summaryHtml}</table>
<br/>
<table>${headerHtml}${rowsHtml}</table>
</body>
</html>`

  const blob = new Blob([String.fromCharCode(0xfeff) + html], { type: 'application/vnd.ms-excel;charset=utf-8;' })
  triggerDownload(blob, filename)
}
