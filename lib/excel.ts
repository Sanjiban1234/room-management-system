type Row = Record<string, string>;

export function exportToExcel(data: Record<string, unknown>[], filename: string) {
  const columns = Object.keys(data[0] || {});
  const escape = (value: unknown) => `"${String(value ?? '').replace(/"/g, '""')}"`;
  const csv = [columns.join(','), ...data.map((row) => columns.map((column) => escape(row[column])).join(','))].join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a'); link.href = url; link.download = `${filename}.csv`; link.click(); URL.revokeObjectURL(url);
}

// CSV avoids parsing complex, attacker-controlled spreadsheet formats.
export async function importFromExcel(file: File): Promise<Row[]> {
  if (file.size > 1024 * 1024 || !file.name.toLowerCase().endsWith('.csv')) throw new Error('Upload a CSV file smaller than 1 MB.');
  const lines = (await file.text()).replace(/^\uFEFF/, '').split(/\r?\n/).filter(Boolean);
  const parse = (line: string) => line.match(/(?:^|,)(?:"((?:[^"]|"")*)"|([^",]*))/g)?.map((value) => value.replace(/^,/, '').replace(/^"|"$/g, '').replace(/""/g, '"').trim()) || [];
  const headers = parse(lines.shift() || '');
  if (!headers.length || headers.length > 20) throw new Error('Invalid CSV header.');
  return lines.slice(0, 500).map((line) => Object.fromEntries(headers.map((header, index) => [header, parse(line)[index] || ''])));
}
