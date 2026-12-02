import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaUserInjured } from "react-icons/fa";
import { patientRecordService } from "../../services/patientRecordService";
import "./Patients.css";

export default function PatientsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("Active");
  const [page, setPage] = useState(1);
  const [result, setResult] = useState({ items: [], total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await patientRecordService.list({ search, status, page, limit: 10 });
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load patients. Check the BKart API connection.");
    } finally {
      setLoading(false);
    }
  }, [search, status, page]);

  useEffect(() => {
    const timer = setTimeout(load, 250);
    return () => clearTimeout(timer);
  }, [load]);

  const deactivate = async (patient) => {
    if (!window.confirm(`Deactivate ${patient.firstName} ${patient.lastName}?`)) return;
    try {
      await patientRecordService.deactivate(patient.id);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to deactivate patient.");
    }
  };

  return (
    <main className="ehr-container records-page">
      <div className="records-head">
        <div><h1 className="ehr-page-title"><FaUserInjured aria-hidden="true" /> Patients</h1><p>Patient records · {result.total} patients</p></div>
        <Link className="records-btn" to="/patients/new">Add patient</Link>
      </div>
      <div className="records-toolbar">
        <label>Search patients<input aria-label="Search patients" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Name, phone, patient number" /></label>
        <label>Status<select aria-label="Filter patient status" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}><option>Active</option><option>Inactive</option><option>All</option></select></label>
      </div>
      {loading ? <div className="records-loading" role="status">Loading patients…</div> : error ? <div className="records-error" role="alert">{error}<button className="records-btn secondary" onClick={load}>Retry</button></div> : result.items.length === 0 ? <div className="records-empty">No patients match these filters.</div> : (
        <div className="records-table-wrap"><table className="records-table"><thead><tr><th>Patient</th><th>Patient number</th><th>Date of birth</th><th>Phone</th><th>Status</th><th>Actions</th></tr></thead><tbody>
          {result.items.map((p) => <tr key={p.id}><td>{p.firstName} {p.lastName}</td><td>{p.patientNumber || `PAT-${p.id}`}</td><td>{p.dob || "—"}</td><td>{p.phone || "—"}</td><td><span className={`records-status ${p.status?.toLowerCase() === "active" ? "active" : "inactive"}`}>{p.status}</span></td><td className="records-actions"><Link to={`/patients/${p.id}`}>View</Link><Link to={`/patients/${p.id}/edit`}>Edit</Link>{p.status !== "Inactive" && <button className="records-btn danger" onClick={() => deactivate(p)}>Deactivate</button>}</td></tr>)}
        </tbody></table></div>
      )}
      <div className="records-pager"><button disabled={page <= 1 || loading} onClick={() => setPage(page - 1)}>Previous</button><span>Page {page} of {result.totalPages || 1}</span><button disabled={page >= (result.totalPages || 1) || loading} onClick={() => setPage(page + 1)}>Next</button></div>
    </main>
  );
}
