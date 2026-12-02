const records = [
  { id: 101, patientNumber: "PAT-101", firstName: "Avery", lastName: "Bennett", dob: "1988-04-12", gender: "Female", phone: "+1 202-555-0101", email: "avery.bennett@example.invalid", status: "Active" },
  { id: 102, patientNumber: "PAT-102", firstName: "Jordan", lastName: "Kim", dob: "1975-09-23", gender: "Male", phone: "+1 202-555-0102", email: "jordan.kim@example.invalid", status: "Active" },
  { id: 103, patientNumber: "PAT-103", firstName: "Riley", lastName: "Morgan", dob: "1994-02-08", gender: "Other", phone: "+1 202-555-0103", email: "riley.morgan@example.invalid", status: "Active" },
  { id: 104, patientNumber: "PAT-104", firstName: "Casey", lastName: "Rivera", dob: "1969-12-17", gender: "Female", phone: "+1 202-555-0104", email: "casey.rivera@example.invalid", status: "Active" }
];
const list = ({ search = "", status = "Active", page = 1, limit = 10 } = {}) => {
  const q = String(search).toLowerCase().replace(/^pat-/, "");
  const filtered = records.filter((p) => (status === "All" || p.status === status) && (!q || `${p.firstName} ${p.lastName} ${p.phone} ${p.patientNumber}`.toLowerCase().includes(q)));
  const start = (Number(page) - 1) * Number(limit);
  return { items: filtered.slice(start, start + Number(limit)), page: Number(page), limit: Number(limit), total: filtered.length, totalPages: Math.ceil(filtered.length / Number(limit)) };
};
export const patientRecordMockAdapter = {
  list,
  get: (id) => records.find((p) => String(p.id) === String(id)) || null,
  create: (data) => { const row = { ...data, id: Date.now(), patientNumber: `PAT-${Date.now()}`, status: "Active" }; records.unshift(row); return row; },
  update: (id, data) => { const i = records.findIndex((p) => String(p.id) === String(id)); if (i < 0) return null; records[i] = { ...records[i], ...data }; return records[i]; },
  deactivate: (id) => { const row = records.find((p) => String(p.id) === String(id)); if (row) row.status = "Inactive"; return { success: true }; }
};
