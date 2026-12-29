import { useContext } from "react";
import toast from "react-hot-toast";
import { NavLink } from "react-router-dom";
import { AppContext } from "../context/AppProvider";

function Sidebar() {
  const { axios, setToken } = useContext(AppContext);

  const handleLogout = async () => {
    const confirm = window.confirm("Are you sure you want to logout?");
    console.log("confirm", confirm);

    if (confirm === false) {
      return;
    }

    setToken("");
    axios.defaults.headers.common["token"] = "";
    localStorage.setItem("token", "");
  };

  const links = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Projects", path: "/project" },
  ];

  return (
    <aside
      className="bg-light border-end p-3"
      style={{ minHeight: "calc(100vh - 56px)" }}
    >
      <h6 className="text-secondary text-uppercase mb-3">Menu</h6>

      <ul className="nav nav-pills flex-column gap-2">
        {links.map((link, index) => (
          <li className="nav-item" key={index}>
            <NavLink
              onClick={link.name}
              to={link.path}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : "text-dark"}`
              }
            >
              {link.name}
            </NavLink>
          </li>
        ))}

        <li className="nav-item">
          <button
            type="button"
            className="nav-link text-danger w-100 text-start"
            onClick={handleLogout}
          >
            Logout
          </button>
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;
