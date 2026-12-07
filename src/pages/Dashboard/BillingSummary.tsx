
import {
  FileText,
  ClipboardList,
  UserRound
} from "lucide-react";

import "./BillingSummary.css";

const billingData = [
  {
    title: "Services awaiting billing",
    count: 2,
    description: "2 records · Service date",
    icon: ClipboardList,
  },
  {
    title: "Claims needing review or follow-up",
    count: 9,
    description: "9 records · Service date",
    icon: FileText,
  },
  {
    title: "Items needing the doctor's input",
    count: 1,
    description: "1 record · Open requests (any date)",
    icon: UserRound,
  },
];

const BillingSummary = () => {
  return (
    <section className="billing-summary">
      <h3>Billing</h3>

      <div className="billing-cards">
        {billingData.map((item) => {
          const Icon = item.icon;

          return (
            <div className="billing-card" key={item.title}>
              <div className="billing-card-header">
                <span>{item.title}</span>
                <Icon size={17} />
              </div>

              <h2>{item.count}</h2>

              <p>{item.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default BillingSummary;
