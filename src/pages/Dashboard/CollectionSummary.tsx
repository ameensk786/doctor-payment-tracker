
import "./CollectionSummary.css";

const collectionData = [
  {
    title: "Eligible clinic collections",
    amount: "$301.00",
    description: "5 records · Funds business date",
    type: "blue",
  },
  {
    title: "Doctor entitlement accrued",
    amount: "$270.20",
    description: "6 records · Posting date",
    type: "blue",
  },
  {
    title: "Doctor payments received",
    amount: "$235.00",
    description: "2 records · Posting date",
    type: "blue",
  },
  {
    title: "Doctor balance payable",
    amount: "$35.20",
    description:
      "1 record · Posting date up to 2026-11-30; due = period end + settlement days",
    type: "gold",
  },
  {
    title: "Of which overdue",
    amount: "$0.00",
    description:
      "0 records · Posting date up to 2026-11-30; due = period end + settlement days",
    type: "gold",
  },
];

const CollectionSummary = () => {
  return (
    <section className="collection-section">
      <h3>Collected and doctor share</h3>

      <div className="collection-grid">
        {collectionData.map((item) => (
          <div
            className={`collection-card ${item.type}`}
            key={item.title}
          >
            <span>{item.title}</span>
            <h2>{item.amount}</h2>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CollectionSummary;
