
import { NavLink } from "react-router-dom";

function Sidebar() {
  const links = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Projects", path: "/project" },
    { name: "Task", path: "/task" },
  ];

  return (
    <aside
      className="bg-light border-end p-3"
      style={{ minHeight: "calc(100vh - 56px)" }}
    >
      <h6 className="text-secondary text-uppercase mb-3">
        Menu
      </h6>

      <ul className="nav nav-pills flex-column gap-2">
        {links.map((link) => (
          <li className="nav-item" key={link.path}>
            <NavLink
              to={link.path}
              className={({ isActive }) =>
                `nav-link ${
                  isActive
                    ? "active"
                    : "text-dark"
                }`
              }
            >
              {link.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
