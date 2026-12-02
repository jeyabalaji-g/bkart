import { useState, useEffect } from "react";
import { FaTimes, FaPlus, FaTrashAlt, FaFileInvoiceDollar } from "react-icons/fa";
import { PatientData } from "../../components/data/patientData";

const STANDARD_PROCEDURES = [
  { code: "99213", description: "Office Visit - Level 3 Established Patient", unitPrice: 150.00 },
  { code: "99214", description: "Office Visit - Level 4 Comprehensive", unitPrice: 220.00 },
  { code: "99203", description: "Office Visit - Level 3 New Patient", unitPrice: 190.00 },
  { code: "80053", description: "Comprehensive Metabolic Panel (CMP)", unitPrice: 130.00 },
  { code: "85025", description: "Complete Blood Count (CBC) with differential", unitPrice: 85.00 },
  { code: "93000", description: "Electrocardiogram (ECG) with interpretation", unitPrice: 140.00 },
  { code: "71045", description: "Chest Radiograph single view", unitPrice: 160.00 },
  { code: "90686", description: "Influenza Virus Vaccine Quadrivalent", unitPrice: 75.00 },
  { code: "CUSTOM", description: "Custom Healthcare Service / Supply", unitPrice: 100.00 }
];

const CreateInvoiceModal = ({
  isOpen,
  onClose,
  onSave,
  initialData = null
}) => {
  const [patientId, setPatientId] = useState("");
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split("T")[0]);
  const [dueDate, setDueDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().split("T")[0];
  });
  const [status, setStatus] = useState("Pending");
  const [notes, setNotes] = useState("Payment due within 14 business days. Thank you for choosing BKart.");

  const [items, setItems] = useState([
    {
      id: 1,
      code: "99213",
      description: "Office Visit - Level 3 Established Patient",
      quantity: 1,
      unitPrice: 150.00,
      tax: 0.00,
      total: 150.00
    }
  ]);

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setPatientId(initialData.patientId || "");
      setPatientName(initialData.patientName || "");
      setPatientPhone(initialData.patientPhone || "");
      setPatientEmail(initialData.patientEmail || "");
      setInvoiceDate(initialData.invoiceDate || new Date().toISOString().split("T")[0]);
      setDueDate(initialData.dueDate || "");
      setStatus(initialData.status || "Pending");
      setNotes(initialData.notes || "");
      setItems(initialData.items && initialData.items.length > 0 ? initialData.items : [
        { id: 1, code: "99213", description: "Office Visit", quantity: 1, unitPrice: 150, tax: 0, total: 150 }
      ]);
    } else {
      const p = PatientData[0] || { id: "101", name: "Fictional Person 01", phone: "+0-000-000-0001" };
      setPatientId(`PAT-${p.id}`);
      setPatientName(p.name);
      setPatientPhone(p.phone || "+0-000-000-0001");
      setPatientEmail(`${p.name.toLowerCase().replace(/\s+/g, "")}@example.invalid`);
      setInvoiceDate(new Date().toISOString().split("T")[0]);
      const d = new Date();
      d.setDate(d.getDate() + 14);
      setDueDate(d.toISOString().split("T")[0]);
      setStatus("Pending");
      setItems([
        {
          id: 1,
          code: "99213",
          description: "Office Visit - Level 3 Established Patient",
          quantity: 1,
          unitPrice: 150.00,
          tax: 0.00,
          total: 150.00
        }
      ]);
    }
    setErrors({});
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handlePatientSelect = (e) => {
    const selId = e.target.value;
    const pat = PatientData.find((p) => String(p.id) === selId.replace("PAT-", ""));
    if (pat) {
      setPatientId(`PAT-${pat.id}`);
      setPatientName(pat.name);
      setPatientPhone(pat.phone || "");
      setPatientEmail(`${pat.name.toLowerCase().replace(/\s+/g, "")}@example.invalid`);
    }
  };

  const handleItemChange = (index, field, value) => {
    const updated = [...items];
    const item = { ...updated[index], [field]: value };

    if (field === "code") {
      const match = STANDARD_PROCEDURES.find((p) => p.code === value);
      if (match && match.code !== "CUSTOM") {
        item.description = match.description;
        item.unitPrice = match.unitPrice;
      }
    }

    const qty = Number(item.quantity) || 1;
    const price = Number(item.unitPrice) || 0;
    const tax = Number(item.tax) || 0;
    item.total = Number(((qty * price) + tax).toFixed(2));

    updated[index] = item;
    setItems(updated);
  };

  const addItem = () => {
    const newItem = {
      id: Date.now(),
      code: "99214",
      description: "Office Visit - Level 4 Comprehensive",
      quantity: 1,
      unitPrice: 220.00,
      tax: 0.00,
      total: 220.00
    };
    setItems([...items, newItem]);
  };

  const removeItem = (index) => {
    if (items.length <= 1) return;
    setItems(items.filter((_, i) => i !== index));
  };

  const subtotal = items.reduce((acc, i) => acc + (Number(i.quantity) || 1) * (Number(i.unitPrice) || 0), 0);
  const taxTotal = items.reduce((acc, i) => acc + (Number(i.tax) || 0), 0);
  const totalAmount = Number((subtotal + taxTotal).toFixed(2));

  const validate = () => {
    const errs = {};
    if (!patientName) errs.patientName = "Patient is required";
    if (!invoiceDate) errs.invoiceDate = "Invoice date is required";
    if (!dueDate) errs.dueDate = "Due date is required";
    if (items.length === 0) errs.items = "At least one service item is required";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      patientId,
      patientName,
      patientPhone,
      patientEmail,
      invoiceDate,
      dueDate,
      status,
      notes,
      items,
      subtotal: Number(subtotal.toFixed(2)),
      taxTotal: Number(taxTotal.toFixed(2)),
      totalAmount
    };

    onSave(payload, initialData?.id);
    onClose();
  };

  return (
    <div className="ehr-modal-backdrop" onClick={onClose}>
      <div className="ehr-modal ehr-modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="ehr-modal-header">
          <h3 className="ehr-modal-title">
            <FaFileInvoiceDollar style={{ color: "#0061F2" }} />
            {initialData ? `Edit Invoice - ${initialData.id}` : "Create New Clinical Invoice"}
          </h3>
          <button type="button" className="ehr-modal-close" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="ehr-modal-body">
          {Object.keys(errors).length > 0 && (
            <div className="ehr-alert ehr-alert-danger">
              {Object.values(errors).join(". ")}
            </div>
          )}
          <div className="ehr-form-grid">
            {/* Patient Select */}
            <div className="ehr-form-group">
              <label className="ehr-form-label">
                Patient <span className="required">*</span>
              </label>
              <select
                value={patientId}
                onChange={handlePatientSelect}
                className="ehr-form-control"
              >
                {PatientData.map((p) => (
                  <option key={p.id} value={`PAT-${p.id}`}>
                    {p.name} (PAT-{p.id})
                  </option>
                ))}
              </select>
            </div>

            {/* Status */}
            <div className="ehr-form-group">
              <label className="ehr-form-label">Invoice Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="ehr-form-control"
              >
                <option value="Draft">Draft</option>
                <option value="Pending">Pending (Sent)</option>
              </select>
            </div>

            {/* Invoice Date */}
            <div className="ehr-form-group">
              <label className="ehr-form-label">
                Invoice Date <span className="required">*</span>
              </label>
              <input
                type="date"
                value={invoiceDate}
                onChange={(e) => setInvoiceDate(e.target.value)}
                className="ehr-form-control"
              />
            </div>

            {/* Due Date */}
            <div className="ehr-form-group">
              <label className="ehr-form-label">
                Due Date <span className="required">*</span>
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="ehr-form-control"
              />
            </div>
          </div>

          {/* Line Items Table */}
          <div style={{ marginTop: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
              <h4 style={{ margin: 0, fontSize: "14px", fontWeight: "700", color: "#1E293B" }}>
                Services & Procedure Line Items
              </h4>
              <button
                type="button"
                className="ehr-btn ehr-btn-secondary ehr-btn-sm"
                onClick={addItem}
              >
                <FaPlus /> Add Line Item
              </button>
            </div>

            <div style={{ overflowX: "auto" }}>
              <table className="line-items-table">
                <thead>
                  <tr>
                    <th style={{ width: "140px" }}>CPT / Code</th>
                    <th>Service Description</th>
                    <th style={{ width: "80px" }}>Qty</th>
                    <th style={{ width: "110px" }}>Unit Price ($)</th>
                    <th style={{ width: "90px" }}>Tax ($)</th>
                    <th style={{ width: "100px", textAlign: "right" }}>Total</th>
                    <th style={{ width: "40px" }}></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, idx) => (
                    <tr key={item.id || idx}>
                      <td>
                        <select
                          value={item.code}
                          onChange={(e) => handleItemChange(idx, "code", e.target.value)}
                          className="ehr-select"
                          style={{ width: "100%", height: "34px", fontSize: "13px" }}
                        >
                          {STANDARD_PROCEDURES.map((p) => (
                            <option key={p.code} value={p.code}>
                              {p.code}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <input
                          type="text"
                          value={item.description}
                          onChange={(e) => handleItemChange(idx, "description", e.target.value)}
                          className="ehr-form-control"
                          style={{ height: "34px", fontSize: "13px" }}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => handleItemChange(idx, "quantity", e.target.value)}
                          className="ehr-form-control"
                          style={{ height: "34px", fontSize: "13px" }}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          step="0.01"
                          value={item.unitPrice}
                          onChange={(e) => handleItemChange(idx, "unitPrice", e.target.value)}
                          className="ehr-form-control"
                          style={{ height: "34px", fontSize: "13px" }}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          step="0.01"
                          value={item.tax}
                          onChange={(e) => handleItemChange(idx, "tax", e.target.value)}
                          className="ehr-form-control"
                          style={{ height: "34px", fontSize: "13px" }}
                        />
                      </td>
                      <td style={{ textAlign: "right", fontWeight: "600" }}>
                        ${Number(item.total).toFixed(2)}
                      </td>
                      <td style={{ textAlign: "center" }}>
                        {items.length > 1 && (
                          <button
                            type="button"
                            className="ehr-action-btn danger"
                            onClick={() => removeItem(idx)}
                            title="Remove item"
                          >
                            <FaTrashAlt />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Calculations Box */}
            <div className="invoice-summary-box">
              <div className="invoice-summary-row">
                <span>Subtotal:</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>
              <div className="invoice-summary-row">
                <span>Tax / Adjustment:</span>
                <strong>${taxTotal.toFixed(2)}</strong>
              </div>
              <div className="invoice-summary-row total">
                <span>Total Amount:</span>
                <span style={{ color: "#0061F2" }}>${totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="ehr-form-group" style={{ marginTop: "16px" }}>
            <label className="ehr-form-label">Payment Terms & Notes</label>
            <textarea
              rows="2"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="ehr-form-control"
            />
          </div>

          <div className="ehr-modal-footer">
            <button
              type="button"
              className="ehr-btn ehr-btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="ehr-btn ehr-btn-primary"
            >
              {initialData ? "Update Invoice" : "Generate Invoice"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateInvoiceModal;
