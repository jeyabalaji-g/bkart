// Clean utility to convert table data to CSV and trigger browser download

export const exportToCSV = (filename, headers, rows) => {
  if (!rows || rows.length === 0) {
    alert("No data available to export");
    return;
  }

  const escapeCSV = (val) => {
    if (val === null || val === undefined) return '""';
    const str = String(val).replace(/"/g, '""');
    return `"${str}"`;
  };

  const headerRow = headers.map((h) => escapeCSV(h.label || h.title || h)).join(",");
  const dataRows = rows.map((row) => {
    return headers.map((h) => {
      const key = h.key || h.field || h;
      const value = typeof key === "function" ? key(row) : row[key];
      return escapeCSV(value);
    }).join(",");
  });

  const csvContent = [headerRow, ...dataRows].join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `${filename}_${new Date().toISOString().split("T")[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
