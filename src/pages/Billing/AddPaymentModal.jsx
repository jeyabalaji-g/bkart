import { useState, useEffect } from "react";
import { FaTimes, FaDollarSign } from "react-icons/fa";

const PAYMENT_METHODS = [
  "Credit Card",
  "Debit Card",
  "Insurance Check",
  "Cash",
  "Bank Transfer (ACH)"
];

const AddPaymentModal = ({
  isOpen,
  onClose,
  invoice,
  onSavePayment
}) => {
  const [paymentDate, setPaymentDate] = useState(new Date().toISOString().split("T")[0]);
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Credit Card");
  const [transactionReference, setTransactionReference] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (invoice) {
      setAmount(invoice.balance ? String(invoice.balance) : "");
      setPaymentDate(new Date().toISOString().split("T")[0]);
      setPaymentMethod("Credit Card");
      setTransactionReference(`TXN-${Math.floor(100000 + Math.random() * 900000)}`);
      setNotes("");
      setError("");
    }
  }, [invoice, isOpen]);

  if (!isOpen || !invoice) return null;

  const currentBalance = Number(invoice.balance) || 0;
  const numAmount = Number(amount) || 0;
  const previewBalance = Math.max(0, currentBalance - numAmount);
  const previewStatus = previewBalance === 0 ? "Paid" : "Partially Paid";

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!numAmount || numAmount <= 0) {
      setError("Please enter a valid payment amount greater than zero");
      return;
    }

    if (numAmount > currentBalance) {
      setError(`Payment cannot exceed the outstanding balance of $${currentBalance.toFixed(2)}`);
      return;
    }

    onSavePayment(invoice.id, {
      paymentDate,
      amount: numAmount,
      paymentMethod,
      transactionReference,
      notes
    });

    onClose();
  };

  return (
    <div className="ehr-modal-backdrop" onClick={onClose}>
      <div className="ehr-modal" onClick={(e) => e.stopPropagation()}>
        <div className="ehr-modal-header">
          <h3 className="ehr-modal-title">
            <FaDollarSign style={{ color: "#10B981" }} />
            Record Payment — {invoice.id}
          </h3>
          <button type="button" className="ehr-modal-close" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="ehr-modal-body">
          {/* Invoice Summary Card */}
          <div style={{ background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: "8px", padding: "14px 18px", marginBottom: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
              <span style={{ fontSize: "13px", color: "#64748B" }}>Patient Name:</span>
              <strong style={{ color: "#1E293B" }}>{invoice.patientName} ({invoice.patientId})</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
              <span style={{ fontSize: "13px", color: "#64748B" }}>Total Invoiced:</span>
              <span style={{ fontWeight: "600" }}>${Number(invoice.totalAmount).toFixed(2)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: "13px", color: "#64748B" }}>Current Balance Due:</span>
              <span style={{ fontWeight: "700", color: "#EF4444", fontSize: "15px" }}>
                ${currentBalance.toFixed(2)}
              </span>
            </div>
          </div>

          {error && (
            <div className="ehr-alert ehr-alert-danger" style={{ marginBottom: "14px" }}>
              {error}
            </div>
          )}

          {/* Payment Amount */}
          <div className="ehr-form-group">
            <label className="ehr-form-label">
              Payment Amount ($) <span className="required">*</span>
            </label>
            <input
              type="number"
              step="0.01"
              max={currentBalance}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="ehr-form-control"
              placeholder="0.00"
              required
            />
          </div>

          <div className="ehr-form-grid">
            {/* Payment Date */}
            <div className="ehr-form-group">
              <label className="ehr-form-label">Payment Date</label>
              <input
                type="date"
                value={paymentDate}
                onChange={(e) => setPaymentDate(e.target.value)}
                className="ehr-form-control"
                required
              />
            </div>

            {/* Payment Method */}
            <div className="ehr-form-group">
              <label className="ehr-form-label">Payment Method</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="ehr-form-control"
              >
                {PAYMENT_METHODS.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Reference */}
          <div className="ehr-form-group">
            <label className="ehr-form-label">Transaction Reference / Check #</label>
            <input
              type="text"
              value={transactionReference}
              onChange={(e) => setTransactionReference(e.target.value)}
              className="ehr-form-control"
              placeholder="e.g. AUTH-981294, Check #1042"
            />
          </div>

          {/* Notes */}
          <div className="ehr-form-group">
            <label className="ehr-form-label">Payment Notes</label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="ehr-form-control"
              placeholder="e.g. Co-pay collected at check-in"
            />
          </div>

          {/* Impact preview */}
          <div style={{ background: "#ECFDF5", border: "1px solid #A7F3D0", borderRadius: "8px", padding: "12px 16px", marginTop: "10px" }}>
            <div style={{ fontSize: "12px", color: "#065F46", display: "flex", justifyContent: "space-between" }}>
              <span>Balance After Payment:</span>
              <strong>${previewBalance.toFixed(2)}</strong>
            </div>
            <div style={{ fontSize: "12px", color: "#065F46", display: "flex", justifyContent: "space-between", marginTop: "4px" }}>
              <span>Updated Invoice Status:</span>
              <strong style={{ textTransform: "uppercase" }}>{previewStatus}</strong>
            </div>
          </div>

          <div className="ehr-modal-footer" style={{ marginTop: "16px", padding: "16px 0 0 0" }}>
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
              Confirm & Post Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPaymentModal;
