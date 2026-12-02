import { useCallback, useEffect, useState } from "react";
import { FaUserMd } from "react-icons/fa";
import { providerService } from "../../services/providerService";
import "../Patients/Patients.css";

const blank = { name: "", email: "", phone: "", specialty: "", department: "", role: "Doctor", status: "Active", password: "" };

export default function Providers() {
  const [filter, setFilter] = useState({ search: "", status: "Active", page: 1 });
  const [data, setData] = useState({ items: [], total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(blank);
  const [showForm, setShowForm] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await providerService.list({ ...filter, limit: 10 });
      setData(result.data);
    } catch (e) {
      setError(e.response?.data?.message || "Unable to load providers. Check the BKart API connection.");
    } finally { setLoading(false); }
  }, [filter]);

  useEffect(() => {
    const timer = setTimeout(load, 200);
    return () => clearTimeout(timer);
  }, [load]);

  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setError("");
    try {
      const payload = { ...form };
      if (editing && !payload.password) delete payload.password;
      if (editing) await providerService.update(editing.id, payload);
      else await providerService.create(payload);
      setEditing(null); setForm(blank); setShowForm(false); await load();
    } catch (err) {
      const d = err.response?.data;
      setError([d?.message, ...(Array.isArray(d?.errors) ? d.errors : [])].filter(Boolean).join(" — ") || "Unable to save provider.");
    } finally { setBusy(false); }
  };

  const edit = (provider) => { setEditing(provider); setForm({ ...blank, ...provider, password: "" }); setShowForm(true); };
  const deactivate = async (provider) => {
    if (!window.confirm(`Deactivate ${provider.name}? They will no longer be available for new bookings.`)) return;
    try {
      await providerService.deactivate(provider.id); await load();
    } catch (e) { setError(e.response?.data?.message || "Unable to deactivate provider."); }
  };

  return (
    <main className="ehr-container records-page">
      <div className="records-head"><div><h1 className="ehr-page-title"><FaUserMd aria-hidden="true" /> Providers</h1><p>Manage clinicians available for appointment booking.</p></div><button className="records-btn" onClick={() => { setEditing(null); setForm({ ...blank }); setShowForm(true); }}>Add provider</button></div>
      {error && <div className="records-error" role="alert">{error}</div>}
      <div className="records-toolbar"><label>Search<input aria-label="Search providers" value={filter.search} onChange={(e) => setFilter({ ...filter, search: e.target.value, page: 1 })} placeholder="Name, email, specialty" /></label><label>Status<select aria-label="Filter provider status" value={filter.status} onChange={(e) => setFilter({ ...filter, status: e.target.value, page: 1 })}><option>Active</option><option>Inactive</option><option>All</option></select></label></div>
      {showForm && <form className="records-form" onSubmit={submit}>
        <div className="records-form-heading wide"><h2><FaUserMd aria-hidden="true" /> {editing ? "Edit provider" : "Add provider"}</h2><p>Enter the provider details used for appointment booking.</p></div>
        <label>Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label><label>Email<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label><label>Phone<input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label><label>Specialty<input value={form.specialty} onChange={(e) => setForm({ ...form, specialty: e.target.value })} /></label><label>Department<input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} /></label>
        <label>Role<select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}><option>Doctor</option><option>Provider</option><option>Physician</option><option>Clinician</option></select></label><label>Status<select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}><option>Active</option><option>Inactive</option></select></label>{!editing && <label>Temporary password<input required minLength="8" type="password" autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>}
        <div className="wide records-actions"><button className="records-btn" disabled={busy}>{busy ? "Saving…" : editing ? "Save provider" : "Create provider account"}</button><button type="button" className="records-btn secondary" onClick={() => { setEditing(null); setForm({ ...blank }); setShowForm(false); }}>Cancel</button></div>
      </form>}
      {loading ? <div role="status" className="records-loading">Loading providers…</div> : data.items.length === 0 ? <div className="records-empty"><strong>No providers found.</strong><p>Add a provider to make them available for appointments.</p><button className="records-btn" onClick={() => { setEditing(null); setForm({ ...blank }); setShowForm(true); }}>Add provider</button></div> : <div className="records-table-wrap"><table className="records-table"><thead><tr><th>Name</th><th>Specialty</th><th>Role</th><th>Email</th><th>Status</th><th>Actions</th></tr></thead><tbody>{data.items.map((p) => <tr key={p.id}><td>{p.name}</td><td>{p.specialty || p.department || "—"}</td><td>{p.role}</td><td>{p.email}</td><td><span className={`records-status ${p.status?.toLowerCase() === "active" ? "active" : "inactive"}`}>{p.status}</span></td><td className="records-actions"><button className="records-btn secondary" onClick={() => edit(p)}>Edit</button>{p.status === "Active" && <button className="records-btn danger" onClick={() => deactivate(p)}>Deactivate</button>}</td></tr>)}</tbody></table></div>}
      <div className="records-pager"><button disabled={filter.page <= 1 || loading} onClick={() => setFilter({ ...filter, page: filter.page - 1 })}>Previous</button><span>Page {filter.page} of {data.totalPages || 1}</span><button disabled={filter.page >= (data.totalPages || 1) || loading} onClick={() => setFilter({ ...filter, page: filter.page + 1 })}>Next</button></div>
    </main>
  );
}
