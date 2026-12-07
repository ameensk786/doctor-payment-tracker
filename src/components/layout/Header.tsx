
import { useState } from "react";
import {ChevronDown } from "lucide-react";
import "./Header.css";

const Header = () => {
  const [practice, setPractice] = useState("springfield");
  const [fromDate, setFromDate] = useState("2026-11-01");
  const [toDate, setToDate] = useState("2026-11-30");

  return (
    <header className="app-header">

      <div className="header-filters">

        <div className="filter-group">
          <label>Practice</label>

          <div className="select-wrapper">
            <select
              value={practice}
              onChange={(e) => setPractice(e.target.value)}
            >
              <option value="springfield">
                Springfield Central Medical (demo)
              </option>
            </select>
            <ChevronDown size={15} />
          </div>
        </div>

        <div className="filter-group">
          <label>From</label>

          <div className="date-wrapper">
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </div>
        </div>

        <div className="filter-group">
          <label>To</label>

          <div className="date-wrapper">
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>
        </div>

      </div>

      <div className="header-timezone">
        Today 05/12/2026 · Australia/Brisbane · AUD
      </div>

    </header>
  );
};

export default Header;
