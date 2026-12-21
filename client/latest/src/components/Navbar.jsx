import React from "react";

const Navbar = () => {
  return (
    <div>
      <nav className="navbar bg-white border-bottom px-4">
        <span className="navbar-brand fw-bold text-primary">TaskFlow</span>

        <div className="d-flex align-items-center gap-2">
          <span className="text-muted small">My Workspace</span>
          <div className="ms-auto">
            <button className="btn btn-primary fw-normal rounded-5">
              Logout
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
