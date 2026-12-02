import { FaTimes, FaPrint, FaDollarSign, FaCheckCircle } from "react-icons/fa";

const ViewInvoiceModal = ({
  isOpen,
  onClose,
  invoice,
  onAddPaymentClick
}) => {
  if (!isOpen || !invoice) return null;

  const handlePrint = () => {
    window.print();
  };

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "paid":
        return <span className="ehr-badge ehr-badge-paid"><span className="ehr-badge-dot" />Paid in Full</span>;
      case "partially paid":
        return <span className="ehr-badge ehr-badge-partially-paid"><span className="ehr-badge-dot" />Partially Paid</span>;
      case "pending":
        return <span className="ehr-badge ehr-badge-pending"><span className="ehr-badge-dot" />Pending</span>;
      case "overdue":
        return <span className="ehr-badge ehr-badge-overdue"><span className="ehr-badge-dot" />Overdue</span>;
      case "draft":
        return <span className="ehr-badge ehr-badge-draft"><span className="ehr-badge-dot" />Draft</span>;
      default:
        return <span className="ehr-badge">{status}</span>;
    }
  };

  return (
    <div className="ehr-modal-backdrop" onClick={onClose}>
      <div className="ehr-modal ehr-modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="ehr-modal-header no-print">
          <h3 className="ehr-modal-title">
            Invoice Statement — {invoice.id}
          </h3>
          <button type="button" className="ehr-modal-close" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        <div className="ehr-modal-body" style={{ padding: "0" }}>
          <div className="printable-invoice-container">
            {/* Header */}
            <div className="invoice-header-grid">
              <div className="invoice-clinic-info">
                <h2>BKart EHR</h2>
                <p>BKart Example Clinic</p>
                <p>100 Example Street, Sample City</p>
                <p>Phone: +1 (202) 555-0199 | Tax ID: DEMO-TAX-ID</p>
              </div>

              <div className="invoice-meta-card">
                <h3>INVOICE</h3>
                <div className="invoice-meta-details">
                  <div><strong>Invoice #:</strong> {invoice.id}</div>
                  <div><strong>Invoice Date:</strong> {invoice.invoiceDate}</div>
                  <div><strong>Due Date:</strong> {invoice.dueDate}</div>
                  <div style={{ marginTop: "6px" }}>{getStatusBadge(invoice.status)}</div>
                </div>
              </div>
            </div>

            {/* Parties */}
            <div className="invoice-parties-grid">
              <div className="invoice-party-col">
                <h4>Billed To (Patient):</h4>
                <strong>{invoice.patientName}</strong>
                <p>Patient ID: {invoice.patientId}</p>
                <p>Phone: {invoice.patientPhone || "N/A"}</p>
                <p>Email: {invoice.patientEmail || "N/A"}</p>
              </div>

              <div className="invoice-party-col">
                <h4>Payment Status & Terms:</h4>
                <p>Terms: Due within 14 days of issue date.</p>
                <p>Accepted Methods: Credit/Debit Card, Insurance Check, ACH Bank Transfer.</p>
                {invoice.balance === 0 && (
                  <p style={{ color: "#10B981", fontWeight: "600", display: "flex", alignItems: "center", gap: "6px", marginTop: "6px" }}>
                    <FaCheckCircle /> Account settled in full
                  </p>
                )}
              </div>
            </div>

            {/* Line Items Table */}
            <div>
              <table className="ehr-table" style={{ border: "1px solid #E2E8F0" }}>
                <thead>
                  <tr>
                    <th>CPT Code</th>
                    <th>Service Description</th>
                    <th style={{ textAlign: "center" }}>Qty</th>
                    <th style={{ textAlign: "right" }}>Unit Price</th>
                    <th style={{ textAlign: "right" }}>Line Total</th>
                  </tr>
                </thead>
                <tbody>
                  {(invoice.items || []).map((item, idx) => (
                    <tr key={idx}>
                      <td style={{ fontWeight: "600", color: "#0061F2" }}>{item.code}</td>
                      <td>{item.description}</td>
                      <td style={{ textAlign: "center" }}>{item.quantity}</td>
                      <td style={{ textAlign: "right" }}>${Number(item.unitPrice).toFixed(2)}</td>
                      <td style={{ textAlign: "right", fontWeight: "600" }}>${Number(item.total).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Summary */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "20px" }}>
              <div style={{ flex: 1, minWidth: "260px" }}>
                <h4 style={{ margin: "0 0 6px 0", fontSize: "12px", color: "#64748B", textTransform: "uppercase" }}>
                  Clinical & Billing Notes
                </h4>
                <p style={{ fontSize: "13px", color: "#475569", background: "#F8FAFC", padding: "12px", borderRadius: "8px", border: "1px solid #E2E8F0" }}>
                  {invoice.notes || "No special billing notes provided."}
                </p>
              </div>

              <div className="invoice-summary-box">
                <div className="invoice-summary-row">
                  <span>Subtotal:</span>
                  <strong>${Number(invoice.subtotal || invoice.totalAmount).toFixed(2)}</strong>
                </div>
                <div className="invoice-summary-row">
                  <span>Tax / Adjustments:</span>
                  <strong>${Number(invoice.taxTotal || 0).toFixed(2)}</strong>
                </div>
                <div className="invoice-summary-row total">
                  <span>Total Amount:</span>
                  <span>${Number(invoice.totalAmount).toFixed(2)}</span>
                </div>
                <div className="invoice-summary-row" style={{ color: "#10B981" }}>
                  <span>Amount Paid:</span>
                  <strong>${Number(invoice.paidAmount || 0).toFixed(2)}</strong>
                </div>
                <div className="invoice-summary-row balance">
                  <span>Outstanding Balance:</span>
                  <span>${Number(invoice.balance || 0).toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Payment Transactions Applied */}
            {invoice.payments && invoice.payments.length > 0 && (
              <div style={{ borderTop: "1px solid #E2E8F0", paddingTop: "16px" }}>
                <h4 style={{ margin: "0 0 10px 0", fontSize: "13px", color: "#1E293B", fontWeight: "700" }}>
                  Payments Applied to this Invoice:
                </h4>
                <table className="ehr-table" style={{ fontSize: "13px" }}>
                  <thead>
                    <tr>
                      <th>Payment ID</th>
                      <th>Date</th>
                      <th>Method</th>
                      <th>Reference #</th>
                      <th style={{ textAlign: "right" }}>Amount Paid</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoice.payments.map((pmt) => (
                      <tr key={pmt.id}>
                        <td><strong>{pmt.id}</strong></td>
                        <td>{pmt.date}</td>
                        <td>{pmt.method}</td>
                        <td>{pmt.reference}</td>
                        <td style={{ textAlign: "right", color: "#10B981", fontWeight: "600" }}>
                          +${Number(pmt.amount).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="ehr-modal-footer no-print">
          <button
            type="button"
            className="ehr-btn ehr-btn-secondary"
            onClick={onClose}
          >
            Close
          </button>

          <button
            type="button"
            className="ehr-btn ehr-btn-secondary"
            onClick={handlePrint}
          >
            <FaPrint /> Print / Download PDF
          </button>

          {invoice.balance > 0 && invoice.status !== "Cancelled" && (
            <button
              type="button"
              className="ehr-btn ehr-btn-primary"
              onClick={() => {
                onClose();
                onAddPaymentClick(invoice);
              }}
            >
              <FaDollarSign /> Record Payment
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ViewInvoiceModal;
