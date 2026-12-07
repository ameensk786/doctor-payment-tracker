
import { useState } from "react";
import {
  Search,
  ArrowLeft,
  Eye,
} from "lucide-react";
import "./Claims.css";

interface Claim {
  id: number;
  encounter: string;
  patient: string;
  doctor: string;
  item: string;
  date: string;
  amount: number;
  status: string;
}

interface HistoryItem {
  id: number;
  message: string;
}

const initialClaims: Claim[] = [
  {
    id: 1,
    encounter: "ENC-1105-1",
    patient: "John Smith",
    doctor: "Dr Anh Nguyen",
    item: "Item 36",
    date: "12/11/2026",
    amount: 85,
    status: "Evidence required",
  },
  {
    id: 2,
    encounter: "ENC-1106-1",
    patient: "Emma Wilson",
    doctor: "Dr David Lee",
    item: "Item 23",
    date: "13/11/2026",
    amount: 55,
    status: "Open",
  },
  {
    id: 3,
    encounter: "ENC-1107-1",
    patient: "Michael Brown",
    doctor: "Dr Sarah Kim",
    item: "Item 36",
    date: "14/11/2026",
    amount: 120,
    status: "Under review",
  },
];

const initialHistory: HistoryItem[] = [
  {
    id: 1,
    message: "05/12/2026, 8:44:37 pm · Created by Kim Lewis",
  },
  {
    id: 2,
    message: "05/12/2026, 8:44:37 pm · Evaluated by Kim Lewis: 4 pass, 1 needs review, 0 issue",
  },
  {
    id: 3,
    message: "05/12/2026, 8:44:37 pm · Evidence requested by Mei Chen: Please record the documented consultation duration for this Level C attendance.",
  },
];

const ruleChecks = [
  {
    check: "Descriptor",
    rule: "item-36-descriptor v1",
    evidence: "Category recorded: consultation. No evidence note.",
    outcome: "Pass",
    explanation:
      "Item 36: GP attendance (Level C) descriptor [SYNTHETIC DEMO RULE]. Recorded service category is consistent with the descriptor.",
  },
  {
    check: "Duration",
    rule: "item-36-duration v1",
    evidence: "No duration recorded",
    outcome: "Needs review",
    explanation:
      "Item 36 requires at least 20 minutes [SYNTHETIC DEMO RULE]. Record the documented duration (at least 20 minutes) before this can pass.",
  },
  {
    check: "Telehealth",
    rule: "item-36-telehealth v1",
    evidence: "Mode recorded: face_to_face",
    outcome: "Pass",
    explanation:
      "Item 36 is a face-to-face attendance item [SYNTHETIC DEMO RULE]. Mode permitted.",
  },
  {
    check: "Eligibility",
    rule: "general-eligibility v1",
    evidence: "Medicare eligibility verified at check-in",
    outcome: "Pass",
    explanation:
      "Patient Medicare eligibility confirmed [SYNTHETIC DEMO RULE]. Verified.",
  },
  {
    check: "Duplicate",
    rule: "builtin-duplicate",
    evidence: "No other line with the same masked patient, item, date and doctor",
    outcome: "Pass",
    explanation: "No duplicate found.",
  },
];

const Claims = () => {
  const [claims] = useState<Claim[]>(initialClaims);
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null);
  const [search, setSearch] = useState("");
  const [requestText, setRequestText] = useState("");
  const [findings, setFindings] = useState("");
  const [notes, setNotes] = useState("");
  const [reviewConfirmed, setReviewConfirmed] = useState(false);
  const [signedOff, setSignedOff] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>(initialHistory);
  const [evidenceRequested, setEvidenceRequested] = useState(false);

  const filteredClaims = claims.filter((claim) =>
    `${claim.encounter} ${claim.patient} ${claim.doctor}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const addHistory = (message: string) => {
    setHistory((previous) => [
      ...previous,
      {
        id: Date.now(),
        message: `${new Date().toLocaleString()} · ${message}`,
      },
    ]);
  };

  const handleRequestEvidence = () => {
    if (!requestText.trim()) return;

    addHistory(`Evidence requested: ${requestText.trim()}`);
    setEvidenceRequested(true);
    setRequestText("");
  };

  const handleSignOff = () => {
    if (!reviewConfirmed || !findings.trim()) return;

    setSignedOff(true);
    addHistory(`Internal review signed off. Findings: ${findings.trim()}`);
  };

  const openClaim = (claim: Claim) => {
    setSelectedClaim(claim);
    setFindings("");
    setNotes("");
    setReviewConfirmed(false);
    setSignedOff(false);
    setEvidenceRequested(false);
    setHistory(initialHistory);
  };

  if (selectedClaim) {
    return (
      <section className="claims-page">
        <button
          className="claims-back-link"
          onClick={() => setSelectedClaim(null)}
        >
          <ArrowLeft size={15} />
          Claims
        </button>

        <div className="billing-review-heading">
          <h1>Billing review: {selectedClaim.encounter}</h1>
          <p>
            {selectedClaim.item} · {selectedClaim.date} ·{" "}
            {selectedClaim.doctor} ·{" "}
            <a href="#service-record">service record</a>
          </p>

          <div className="billing-review-status">
            <span>
              Internal review{" "}
              <b className="review-badge">
                {signedOff ? "Signed off" : "Evidence required"}
              </b>
            </span>
            <span>
              Payer claim <b className="neutral-badge">none</b>
            </span>
            <span>
              Payment <b className="neutral-badge">Open</b>
            </span>
          </div>
        </div>

        <div className="claims-panel">
          <h2>Checks against rules in force on {selectedClaim.date}</h2>

          <div className="rules-table-wrapper">
            <table className="rules-table">
              <thead>
                <tr>
                  <th>Check</th>
                  <th>Rule and source</th>
                  <th>Evidence used</th>
                  <th>Outcome</th>
                  <th>Explanation</th>
                </tr>
              </thead>

              <tbody>
                {ruleChecks.map((rule) => (
                  <tr key={rule.check}>
                    <td>{rule.check}</td>
                    <td>
                      {rule.rule}
                      <br />
                      <span className="synthetic-label">SYNTHETIC</span>
                      <br />
                      <a href="#mbs-reference">MBS Online item 36</a>
                    </td>
                    <td>{rule.evidence}</td>
                    <td>
                      <span
                        className={`outcome-badge ${
                          rule.outcome === "Pass" ? "pass" : "needs-review"
                        }`}
                      >
                        {rule.outcome}
                      </span>
                    </td>
                    <td>{rule.explanation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            className="secondary-action"
            onClick={() => addHistory("Billing rule checks re-run")}
          >
            Re-run checks
          </button>
        </div>

        <div className="claims-panel reviewer-panel">
          <h2>Reviewer actions</h2>

          <label>Request evidence or clarification</label>
          <input
            type="text"
            value={requestText}
            onChange={(event) => setRequestText(event.target.value)}
            placeholder="What is needed, and from whom"
          />

          <button
            className="secondary-action request-button"
            onClick={handleRequestEvidence}
            disabled={!requestText.trim()}
          >
            Request evidence
          </button>

          {evidenceRequested && (
            <p className="action-success">
              Evidence request added to history.
            </p>
          )}

          <div className="signoff-section">
            <h3>Sign off</h3>

            <label>Findings</label>
            <textarea
              value={findings}
              onChange={(event) => setFindings(event.target.value)}
              disabled={signedOff}
            />

            <label>Notes</label>
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              disabled={signedOff}
            />

            <label className="review-confirmation">
              <input
                type="checkbox"
                checked={reviewConfirmed}
                onChange={(event) =>
                  setReviewConfirmed(event.target.checked)
                }
                disabled={signedOff}
              />
              Reviewed against applicable billing rules and supported by the
              evidence recorded.
            </label>

            <button
              className="signoff-button"
              onClick={handleSignOff}
              disabled={
                !reviewConfirmed || !findings.trim() || signedOff
              }
            >
              {signedOff ? "Signed off" : "Record internal sign-off"}
            </button>
          </div>
        </div>

        <div className="claims-panel history-panel">
          <h2>History</h2>

          <ul>
            {history.map((item) => (
              <li key={item.id}>{item.message}</li>
            ))}
          </ul>

          <h3>All reviews of this service</h3>
          <ul>
            <li>
              <a href="#review-8">Review #8</a>{" "}
              <span className="review-badge">
                {signedOff ? "Signed off" : "Evidence required"}
              </span>
            </li>
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section className="claims-page">
      <div className="claims-heading">
        <div>
          <h1>Claims</h1>
          <p>Review and manage clinic billing claims.</p>
        </div>
      </div>

      <div className="claims-list-panel">
        <div className="claims-list-toolbar">
          <div className="claims-list-search">
            <Search size={18} />
            <input
              placeholder="Search encounter, patient or doctor..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <span>{filteredClaims.length} claims</span>
        </div>

        <div className="claims-list-table-wrapper">
          <table className="claims-list-table">
            <thead>
              <tr>
                <th>Encounter</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Service</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Review status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredClaims.map((claim) => (
                <tr key={claim.id}>
                  <td>{claim.encounter}</td>
                  <td>{claim.patient}</td>
                  <td>{claim.doctor}</td>
                  <td>{claim.item}</td>
                  <td>{claim.date}</td>
                  <td>${claim.amount.toFixed(2)}</td>
                  <td>
                    <span className="review-badge">
                      {claim.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="open-review-button"
                      onClick={() => openClaim(claim)}
                    >
                      <Eye size={15} />
                      Review
                    </button>
                  </td>
                </tr>
              ))}

              {filteredClaims.length === 0 && (
                <tr>
                  <td colSpan={8} className="claims-empty">
                    No claims found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Claims;
