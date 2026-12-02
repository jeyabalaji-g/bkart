import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { patientRecordService } from "../../services/patientRecordService";

export default function PatientSelector({ value, onChange, label = "Search patient", includeInactive = false }) {
  const [query, setQuery] = useState(value ? `${value.firstName} ${value.lastName}` : "");
  const [items, setItems] = useState(value ? [value] : []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    if (value) setQuery(`${value.firstName} ${value.lastName}`);
  }, [value]);
  useEffect(() => {
    if (query.trim().length < 2) { setItems(value ? [value] : []); setLoading(false); return undefined; }
    let active = true;
    const timer = setTimeout(async () => {
      setLoading(true); setError("");
      try {
        const result = await patientRecordService.search(query.trim());
        if (active) setItems(result.data?.items || []);
      } catch (err) {
        if (active) { setItems([]); setError(err.response?.data?.message || "Unable to search patients. Check the BKart API connection."); }
      } finally { if (active) setLoading(false); }
    }, 300);
    return () => { active = false; clearTimeout(timer); };
  }, [query, value]);
  const selected = value?.id ? String(value.id) : "";
  return <div className="patient-selector">
    <label htmlFor="patient-selector-search">{label}</label>
    <input id="patient-selector-search" type="search" minLength={2} value={query} onChange={(event) => { setQuery(event.target.value); onChange(null); }} placeholder="Type at least 2 characters" aria-describedby="patient-selector-state" />
    <div id="patient-selector-state" aria-live="polite">{loading ? "Searching patients…" : error || (query.trim().length < 2 ? "Enter at least 2 characters." : items.length === 0 ? "No patients found." : "")}</div>
    {items.length > 0 && query.trim().length >= 2 && <select aria-label="Matching patients" value={selected} onChange={(event) => onChange(items.find((p) => String(p.id) === event.target.value) || null)}>
      <option value="">Select a patient</option>{items.map((p) => <option key={p.id} value={p.id}>{p.firstName} {p.lastName} · {p.patientNumber || `PAT-${p.id}`} · {p.phone}</option>)}
    </select>}
    {!loading && !error && query.trim().length >= 2 && items.length === 0 && <Link to="/patients/new">Add Patient</Link>}
    {includeInactive && value?.status === "Inactive" && <span>Historical patient record (inactive)</span>}
  </div>;
}
