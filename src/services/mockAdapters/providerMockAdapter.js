const records = [
  { id: 1, name: "Morgan Ellis", email: "morgan.ellis@example.invalid", phone: "+1 202-555-0181", specialty: "Family Medicine", department: "Primary Care", role: "Doctor", status: "Active" },
  { id: 2, name: "Taylor Brooks", email: "taylor.brooks@example.invalid", phone: "+1 202-555-0182", specialty: "Cardiology", department: "Cardiology", role: "Provider", status: "Active" }
];
const list = ({ search = "", status = "Active", page = 1, limit = 10 } = {}) => { const q = search.toLowerCase(); const found = records.filter((p) => (status === "All" || p.status === status) && (!q || `${p.name} ${p.email} ${p.specialty}`.toLowerCase().includes(q))); const start = (Number(page) - 1) * Number(limit); return { items: found.slice(start, start + Number(limit)), page: Number(page), limit: Number(limit), total: found.length, totalPages: Math.ceil(found.length / Number(limit)) }; };
export const providerMockAdapter = {
  list,
  create: (data) => { const row = { ...data, id: Date.now(), status: data.status || "Active" }; delete row.password; records.unshift(row); return row; },
  update: (id, data) => { const i = records.findIndex((p) => String(p.id) === String(id)); if (i < 0) return null; records[i] = { ...records[i], ...data }; delete records[i].password; return records[i]; },
  deactivate: (id) => { const row = records.find((p) => String(p.id) === String(id)); if (row) row.status = "Inactive"; return { success: true }; }
};
