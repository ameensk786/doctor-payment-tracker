
import "./StillOwedSummary.css";

const owedData = [
  {
    title: "Owed by Medicare and other payers",
    amount: "$346.00",
    description: "6 records · Service date (ageing by due date)",
  },
  {
    title: "Owed by patients",
    amount: "$35.00",
    description: "1 record · Service date (ageing by due date)",
  },
  {
    title: "Medicare benefit payable to patients (not clinic income)",
    amount: "$90.00",
    description: "2 records · Service date",
  },
];

const StillOwedSummary = () => {
  return (
    <section className="owed-section">
      <h3>Still owed to the clinic</h3>

      <div className="owed-grid">
        {owedData.map((item) => (
          <div className="owed-card" key={item.title}>
            <span>{item.title}</span>
            <h2>{item.amount}</h2>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StillOwedSummary;
