
import { useState } from "react";
import "./PaymentFlow.css";

const paymentData = [
  { date: "25/11/2026", service: "ENC-1110-1", doctor: "Dr Anh Nguyen", item: "—", invoice: "non-billable", claim: "—", status: "", received: "$0.00", share: "$0.00", review: "—" },
  { date: "24/11/2026", service: "ENC-1109-2", doctor: "Dr Anh Nguyen", item: "10990", invoice: "INV-1109", claim: "CLM-1109", status: "Submitted", received: "$0.00", share: "$0.00", review: "Checks passed" },
  { date: "24/11/2026", service: "ENC-1109-1", doctor: "Dr Anh Nguyen", item: "23", invoice: "INV-1109", claim: "CLM-1109", status: "Submitted", received: "$0.00", share: "$0.00", review: "Checks passed" },
  { date: "21/11/2026", service: "ENC-1108-1", doctor: "Dr Anh Nguyen", item: "23", invoice: "INV-1108", claim: "patient claims", status: "", received: "$0.00", share: "$59.50", review: "Checks passed" },
  { date: "20/11/2026", service: "ENC-1107-1", doctor: "Dr Anh Nguyen", item: "23", invoice: "INV-1107", claim: "patient claims", status: "", received: "$50.00", share: "$35.00", review: "Checks passed" },
  { date: "18/11/2026", service: "ENC-1106-1", doctor: "Dr Anh Nguyen", item: "23", invoice: "none", claim: "—", status: "", received: "$0.00", share: "$0.00", review: "Checks passed" },
  { date: "12/11/2026", service: "ENC-1105-1", doctor: "Dr Anh Nguyen", item: "36", invoice: "INV-1105", claim: "—", status: "", received: "$0.00", share: "$0.00", review: "Evidence required" },
  { date: "10/11/2026", service: "ENC-1104-1", doctor: "Dr Anh Nguyen", item: "44", invoice: "INV-1104", claim: "CLM-1104", status: "Rejected", received: "$0.00", share: "$0.00", review: "Potential issue" },
  { date: "06/11/2026", service: "ENC-1103-1", doctor: "Dr Anh Nguyen", item: "44", invoice: "INV-1103", claim: "CLM-1103", status: "Accepted", received: "$100.00", share: "$70.00", review: "Checks passed" },
  { date: "05/11/2026", service: "ENC-1102-1", doctor: "Dr Anh Nguyen", item: "36", invoice: "INV-1102", claim: "CLM-1102", status: "Accepted", received: "$85.00", share: "$59.50", review: "Signed off" },
  { date: "03/11/2026", service: "ENC-1101-2", doctor: "Dr Anh Nguyen", item: "10990", invoice: "INV-1101", claim: "CLM-1101", status: "Accepted", received: "$21.00", share: "$14.70", review: "Signed off" },
  { date: "03/11/2026", service: "ENC-1101-1", doctor: "Dr Anh Nguyen", item: "23", invoice: "INV-1101", claim: "CLM-1101", status: "Accepted", received: "$45.00", share: "$31.50", review: "Signed off" },
];

const PaymentFlow = () => {
  const [search, setSearch] = useState("");

  const filteredData = paymentData.filter((row) =>
    Object.values(row).some((value) =>
      value.toLowerCase().includes(search.toLowerCase().trim())
    )
  );

  return (
    <section className="payment-flow">
      <h3>Payment flow by service</h3>

      <p className="payment-description">
        Each row follows one service line from billing to the doctor's share.
        Select a row for invoices, claims, receipts and settlement.
      </p>

      <input
        className="payment-search"
        type="text"
        placeholder="Filter rows..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="payment-table-wrapper">
        <table className="payment-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Service</th>
              <th>Doctor</th>
              <th>Item</th>
              <th>Invoice</th>
              <th>Claim</th>
              <th>Clinic received</th>
              <th>Doctor share</th>
              <th>Review</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.map((row) => (
              <tr key={row.service}>
                <td>{row.date}</td>
                <td>{row.service}</td>
                <td>{row.doctor}</td>
                <td>{row.item}</td>
                <td>{row.invoice}</td>
                <td>
                  {row.claim}
                  {row.status && (
                    <span className={`claim-badge ${row.status.toLowerCase()}`}>
                      {row.status}
                    </span>
                  )}
                </td>
                <td>{row.received}</td>
                <td>{row.share}</td>
                <td>
                  <span className={`review-badge ${row.review.toLowerCase().replace(/ /g, "-")}`}>
                    {row.review}
                  </span>
                </td>
              </tr>
            ))}

            {filteredData.length === 0 && (
              <tr>
                <td colSpan={9} className="no-results">
                  No matching records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default PaymentFlow;
