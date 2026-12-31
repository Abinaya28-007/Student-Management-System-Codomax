
import { Menu, Bell, Search } from "lucide-react";

function Header({ onMenuClick }) {
  return (
    <header className="top-header">
      <div className="header-left">
        <button className="menu-toggle" onClick={onMenuClick}>
          <Menu size={23} />
        </button>

        <div className="header-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Student Management System"
            readOnly
          />
        </div>
      </div>

      <div className="header-right">
        <button className="notification-btn" aria-label="Notifications">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>
          <div className="admin-info">
            <strong>Administrator</strong>
            <small>Admin</small>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
