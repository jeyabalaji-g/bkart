import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FaUserPlus } from "react-icons/fa";
import { patientRecordService } from "../../services/patientRecordService";
import "./Patients.css";

const empty = { firstName: "", lastName: "", dob: "", gender: "", phone: "", email: "", address: "", bloodGroup: "" };

export default function PatientFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(Boolean(id));
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    patientRecordService.get(id).then((r) => {
      if (!r.data) throw new Error("Patient not found");
      setForm({ ...empty, ...r.data });
    }).catch((e) => setError(e.response?.data?.message || e.message || "Unable to load patient.")).finally(() => setLoading(false));
  }, [id]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault(); setError("");
    try {
      const response = id ? await patientRecordService.update(id, form) : await patientRecordService.create(form);
      navigate(`/patients/${response.data.id}`);
    } catch (err) {
      const data = err.response?.data;
      setError([data?.message, ...(Array.isArray(data?.errors) ? data.errors : [])].filter(Boolean).join(" — ") || "Unable to save patient. Check the BKart API connection.");
    }
  };

  if (loading) return <main className="ehr-container records-page"><div className="records-loading" role="status">Loading patient…</div></main>;

  return (
    <main className="ehr-container records-page">
      <div className="records-head">
        <div>
          <h1 className="ehr-page-title"><FaUserPlus aria-hidden="true" /> {id ? "Edit patient" : "Add patient"}</h1>
          <p>Enter accurate patient details for the clinical record.</p>
        </div>
        <Link className="records-btn secondary" to="/patients">Back to patients</Link>
      </div>
      {error && <div role="alert" className="records-error">{error}</div>}
      <form className="records-form" onSubmit={submit}>
        <div className="records-form-heading wide"><h2>Patient information</h2><p>Fields marked required must be completed before saving.</p></div>
        <label>First name <span className="required-mark">*</span><input required name="firstName" value={form.firstName || ""} onChange={change} autoComplete="given-name" /></label>
        <label>Last name <span className="required-mark">*</span><input required name="lastName" value={form.lastName || ""} onChange={change} autoComplete="family-name" /></label>
        <label>Date of birth<input type="date" name="dob" max={new Date().toISOString().slice(0, 10)} value={form.dob || ""} onChange={change} /></label>
        <label>Gender<select name="gender" value={form.gender || ""} onChange={change}><option value="">Choose gender</option><option>Female</option><option>Male</option><option>Other</option><option>Prefer not to say</option></select></label>
        <label>Phone <span className="required-mark">*</span><input required type="tel" name="phone" value={form.phone || ""} onChange={change} autoComplete="tel" /></label>
        <label>Email<input type="email" name="email" value={form.email || ""} onChange={change} autoComplete="email" /></label>
        <label>Blood group<input name="bloodGroup" value={form.bloodGroup || ""} onChange={change} placeholder="e.g. O+" /></label>
        <label className="wide">Address<textarea name="address" rows="3" value={form.address || ""} onChange={change} autoComplete="street-address" /></label>
        <div className="wide records-actions records-form-actions"><Link className="records-btn secondary" to="/patients">Cancel</Link><button className="records-btn" type="submit">{id ? "Save changes" : "Create patient"}</button></div>
      </form>
    </main>
  );
}
