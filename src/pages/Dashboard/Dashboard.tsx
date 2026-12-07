
import { useState } from "react";

import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import DemoNotice from "../../components/common/DemoNotice";

import BillingSummary from "./BillingSummary";
import StillOwedSummary from "./StillOwedSummary";
import CollectionSummary from "./CollectionSummary";
import PaymentFlow from "./PaymentFlow";

import Services from "../Services/Services";
import Claims from "../Claims/Claims";
import Reconciliation from "../Reconciliation/Reconciliation";

import "./Dashboard.css";

interface DashboardProps {
  onLogout: () => void;
}

const Dashboard = ({ onLogout }: DashboardProps) => {
  const [activePage, setActivePage] = useState("Dashboard");

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        onLogout={onLogout}
      />

      <main className="main-content">
        <Header />

        <DemoNotice />

        {activePage === "Dashboard" && (
          <>
            <h1>Hello, Dr Anh Nguyen</h1>
            <p>01/11/2026 to 30/11/2026.</p>

            <BillingSummary />
            <StillOwedSummary />
            <CollectionSummary />
            <PaymentFlow />
          </>
        )}

        {activePage === "Services" && <Services />}
        {activePage === "Claims" && <Claims />}
        {activePage === "Reconciliation" && <Reconciliation />}

        {!["Dashboard", "Services", "Claims", "Reconciliation"].includes(activePage) && (
          <section>
            <h1>{activePage}</h1>
            <p>This page is coming soon.</p>
          </section>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
