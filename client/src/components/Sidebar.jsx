
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  GraduationCap,
  Settings,
  School,
  X
} from "lucide-react";

function Sidebar({ open, closeSidebar }) {
  const menuItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "All Students", path: "/students", icon: Users },
    { name: "Add Student", path: "/students/add", icon: UserPlus }
  ];

  return (
    <>
      {open && (
        <div className="sidebar-overlay" onClick={closeSidebar} />
      )}

      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">
            <GraduationCap size={27} />
          </div>
          <div>
            <h2>EduManage</h2>
            <span>Student Portal</span>
          </div>
          <button className="close-sidebar" onClick={closeSidebar}>
            <X size={20} />
          </button>
        </div>

        <div className="menu-label">MAIN MENU</div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  isActive ? "menu-link active" : "menu-link"
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="school-card">
            <School size={25} />
            <div>
              <strong>EduManage</strong>
              <small>Management System</small>
            </div>
          </div>

          <div className="sidebar-footer">
            <Settings size={17} />
            <span>System Version 1.0</span>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
