
import {
  LayoutDashboard,
  BriefcaseMedical,
  FileText,
  Wallet,
  ReceiptText,
  Settings,
  ArrowLeftRight,
  LogOut,
} from "lucide-react";

import "./Sidebar.css";

interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Services", icon: BriefcaseMedical },
  { label: "Claims", icon: FileText },
  { label: "Reconciliation", icon: ArrowLeftRight },
  { label: "Doctor Payments", icon: Wallet },
  { label: "Statements", icon: ReceiptText },
  { label: "Settings", icon: Settings },
];

const Sidebar = ({ activePage, onNavigate, onLogout }: SidebarProps) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        Doctor Payment
        <br />
        Tracker
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              className={`sidebar-link ${
                activePage === item.label ? "active" : ""
              }`}
              type="button"
              onClick={() => onNavigate(item.label)}
            >
              <Icon size={17} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-user">
          <div className="user-avatar">A</div>

          <div className="user-details">
            <strong>Dr Anh Nguyen</strong>
            <span>Doctor</span>
          </div>
        </div>

        <button
          type="button"
          className="sidebar-link logout-link"
          onClick={onLogout}
        >
          <LogOut size={17} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
