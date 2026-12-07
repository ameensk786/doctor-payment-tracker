
import { useState } from "react";
import { ArrowLeft, Search } from "lucide-react";
import "./Reconciliation.css";

interface Match {
  id: number;
  encounter: string;
  payer: string;
  date: string;
  balance: number;
  claim: string;
  reason: string;
  proposed: number;
}

interface Allocation {
  id: number;
  serviceLine: string;
  party: string;
  method: string;
  by: string;
  when: string;
  amount: number;
}

const initialMatches: Match[] = [
  { id: 1, encounter: "ENC-1103-1", payer: "Medicare", date: "06/11/2026", balance: 25, claim: "CLM-1103", reason: "service 30 days before funds", proposed: 12 },
  { id: 2, encounter: "ENC-1104-1", payer: "Medicare", date: "10/11/2026", balance: 125, claim: "CLM-1104", reason: "service 26 days before funds", proposed: 12 },
  { id: 3, encounter: "ENC-1105-1", payer: "Medicare", date: "12/11/2026", balance: 85, claim: "CLM-1105", reason: "service 24 days before funds", proposed: 12 },
  { id: 4, encounter: "ENC-1106-1", payer: "Medicare", date: "18/11/2026", balance: 45, claim: "CLM-1106", reason: "service 18 days before funds", proposed: 12 },
  { id: 5, encounter: "ENC-2202-1", payer: "Medicare", date: "19/11/2026", balance: 85, claim: "CLM-2202", reason: "service 17 days before funds", proposed: 12 },
];

const initialAllocations: Allocation[] = [
  { id: 11, serviceLine: "ENC-1109-1", party: "Medicare", method: "reference", by: "Sam Okafor", when: "05/12/2026, 8:44:51 pm", amount: 45 },
  { id: 12, serviceLine: "ENC-1109-2", party: "Medicare", method: "reference", by: "Sam Okafor", when: "05/12/2026, 8:44:51 pm", amount: 21 },
];

const Reconciliation = () => {
  const [matches, setMatches] = useState(initialMatches);
  const [allocations, setAllocations] = useState(initialAllocations);
  const [selectedRemittance, setSelectedRemittance] = useState(false);
  const [unallocated, setUnallocated] = useState(12);
  const [amounts, setAmounts] = useState<Record<number, string>>({});
  const [reason, setReason] = useState("");
  const [search, setSearch] = useState("");
  const [importCommitted, setImportCommitted] = useState(false);

  const allocate = (match: Match) => {
    const amount = Number(amounts[match.id] ?? match.proposed);

    if (!Number.isFinite(amount) || amount <= 0 || amount > unallocated || amount > match.balance) {
      return;
    }

    setUnallocated((previous) => previous - amount);

    setAllocations((previous) => [
      ...previous,
      {
        id: Date.now(),
        serviceLine: match.encounter,
        party: match.payer,
        method: "reference",
        by: "Sam Okafor",
        when: new Date().toLocaleString(),
        amount,
      },
    ]);

    setMatches((previous) =>
      previous.map((item) =>
        item.id === match.id
          ? { ...item, balance: item.balance - amount }
          : item
      )
    );

    setReason("");
  };

  const reverseAllocation = (allocation: Allocation) => {
    setUnallocated((previous) => previous + allocation.amount);

    setMatches((previous) =>
      previous.map((match) =>
        match.encounter === allocation.serviceLine
          ? { ...match, balance: match.balance + allocation.amount }
          : match
      )
    );

    setAllocations((previous) =>
      previous.filter((item) => item.id !== allocation.id)
    );
  };

  const filteredMatches = matches.filter((match) =>
    `${match.encounter} ${match.claim} ${match.payer}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (!selectedRemittance) {
    return (
      <section className="reconciliation-page">
        <div className="reconciliation-heading">
          <div>
            <h1>Reconciliation</h1>
            <p>Review remittances and allocate received payments.</p>
          </div>
        </div>

        <div className="remittance-list-panel">
          <div className="remittance-list-toolbar">
            <div className="remittance-search">
              <Search size={17} />
              <input
                placeholder="Search remittance..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <span>1 remittance</span>
          </div>

          <table className="remittance-list-table">
            <thead>
              <tr>
                <th>Reference</th>
                <th>Payer</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Unallocated</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {["REM-1206"].filter((item) =>
                item.toLowerCase().includes(search.toLowerCase())
              ).map((item) => (
                <tr key={item}>
                  <td>{item}</td>
                  <td>Medicare</td>
                  <td>06/12/2026</td>
                  <td>$78.00</td>
                  <td>${unallocated.toFixed(2)}</td>
                  <td><span className="remittance-status">Remittance reported</span></td>
                  <td>
                    <button
                      className="remittance-open-btn"
                      onClick={() => setSelectedRemittance(true)}
                    >
                      Open
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  return (
    <section className="reconciliation-page">
      <button
        className="reconciliation-back"
        onClick={() => setSelectedRemittance(false)}
      >
        <ArrowLeft size={15} /> Reconciliation
      </button>

      <div className="remittance-heading">
        <h1>Remittance REM-1206</h1>
        <p>
          Medicare · 06/12/2026 ·
          <span className="remittance-status"> Remittance reported </span>
        </p>
      </div>

      <div className="remittance-detail-grid">
        <div className="remittance-panel funds-panel">
          <h2>Funds received</h2>

          <div className="funds-info">
            <span>Amount</span>
            <strong>$78.00</strong>
            <span>Unallocated</span>
            <strong>${unallocated.toFixed(2)}</strong>
            <span className="funds-note">
              (overpayment or unmatched; stays visible until allocated)
            </span>
            <span>Bank</span>
            <strong>not yet linked to a deposit</strong>
          </div>

          <h3>Remittance lines as reported</h3>

          <table className="remittance-lines-table">
            <thead>
              <tr>
                <th>Line</th>
                <th>Claim</th>
                <th>Invoice</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>CLM-1109</td>
                <td>—</td>
                <td>$66.00</td>
              </tr>
              <tr>
                <td>2</td>
                <td>CLM-9999</td>
                <td>—</td>
                <td>$12.00</td>
              </tr>
            </tbody>
          </table>

          <button
            className="import-committed-btn"
            onClick={() => setImportCommitted(true)}
          >
            {importCommitted ? "Import committed" : "Import committed"}
          </button>
          {importCommitted && (
            <p className="remittance-success">
              Demo import confirmed.
            </p>
          )}
        </div>

        <div className="remittance-panel matches-panel">
          <h2>Suggested matches</h2>
          <p className="matches-description">
            Ranked by reference, amount, provider and dates. Check each before allocating.
          </p>

          {filteredMatches.map((match) => (
            <div className="suggested-match" key={match.id}>
              <p>
                <a href="#encounter">{match.encounter}</a>
                {" · "}{match.payer}
                {" · "}{match.date}
                {" · balance ${match.balance.toFixed(2)}"}
                {match.claim !== "CLM-1105" && ` · claims ${match.claim}`}
              </p>

              <small>Why: {match.reason}</small>

              <p className="proposed-amount">
                Proposed ${Number(amounts[match.id] ?? match.proposed).toFixed(2)}
                {" → receivable balance after ${Math.max(0, match.balance - Number(amounts[match.id] ?? match.proposed)).toFixed(2)}"}
                {", fund remaining after $0.00"}
              </p>

              <div className="allocate-controls">
                <input
                  type="number"
                  min="0.01"
                  max={Math.min(match.balance, unallocated)}
                  step="0.01"
                  value={amounts[match.id] ?? String(match.proposed)}
                  onChange={(e) =>
                    setAmounts((previous) => ({
                      ...previous,
                      [match.id]: e.target.value,
                    }))
                  }
                />
                <button
                  onClick={() => allocate(match)}
                  disabled={unallocated <= 0 || match.balance <= 0}
                >
                  Allocate
                </button>
              </div>
            </div>
          ))}

          <div className="allocation-reason">
            <label>Reason (optional, kept in the audit trail)</label>
            <input
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="remittance-panel allocation-history-panel">
        <h2>Allocation history</h2>
        <p>Allocations are never edited. A change is a reversing entry plus a new allocation.</p>

        <div className="allocation-table-wrapper">
          <table className="allocation-history-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Service line</th>
                <th>Party</th>
                <th>Method</th>
                <th>By</th>
                <th>When</th>
                <th>Amount</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {allocations.map((allocation) => (
                <tr key={allocation.id}>
                  <td>{allocation.id}</td>
                  <td>{allocation.serviceLine}</td>
                  <td>{allocation.party}</td>
                  <td>{allocation.method}</td>
                  <td>{allocation.by}</td>
                  <td>{allocation.when}</td>
                  <td>${allocation.amount.toFixed(2)}</td>
                  <td>
                    <button
                      className="reverse-allocation-btn"
                      onClick={() => reverseAllocation(allocation)}
                    >
                      Reverse
                    </button>
                  </td>
                </tr>
              ))}
              {allocations.length === 0 && (
                <tr>
                  <td colSpan={8}>No allocation history available.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Reconciliation;
