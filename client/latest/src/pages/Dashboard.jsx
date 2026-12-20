import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dashboardRes, projectRes] = await Promise.all([
          api.get("/dashboard"),
          api.get("/projects"),
        ]);

        setDashboard(dashboardRes.data.dashboard);
        setProjects(projectRes.data.projects || []);
      } catch (error) {
        setError(error.response?.data?.message || "Unable to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="text-center mt-5">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="alert alert-danger m-4">{error}</div>;
  }

  const cards = [
    {
      title: "Total Projects",
      value: dashboard.totalProjects,
      color: "primary",
    },
    {
      title: "Total Tasks",
      value: dashboard.totalTasks,
      color: "info",
    },
    {
      title: "Completed Tasks",
      value: dashboard.completedTasks,
      color: "success",
    },
    {
      title: "Pending Tasks",
      value: dashboard.pendingTasks,
      color: "warning",
    },
    {
      title: "In Progress",
      value: dashboard.inProgressTasks,
      color: "secondary",
    },
  ];

  return (
    <div className="container-fluid bg-light min-vh-100 p-0">
      {/* Top Navbar */}
      <nav className="navbar bg-white border-bottom px-4">
        <span className="navbar-brand fw-bold text-primary">TaskFlow</span>

        <div className="d-flex align-items-center gap-2">
          <span className="text-muted small">My Workspace</span>
          <div
            className="rounded-circle bg-primary text-white
                        d-flex align-items-center justify-content-center"
            style={{ width: "35px", height: "35px" }}
          >
            U
          </div>
        </div>
      </nav>

      <div className="row g-0">
        {/* Sidebar */}
        <aside
          className="col-md-2 bg-white border-end
                    p-3 min-vh-100"
        >
          <p className="text-muted small fw-semibold">MENU</p>

          <Link
            to="/dashboard"
            className="d-block text-decoration-none
                        text-primary bg-primary-subtle rounded p-2 mb-2"
          >
            Dashboard
          </Link>

          <Link
            to="/projects"
            className="d-block text-decoration-none
                        text-dark p-2 mb-2"
          >
            Projects
          </Link>

          <Link
            to="/tasks"
            className="d-block text-decoration-none
                        text-dark p-2"
          >
            Tasks
          </Link>
        </aside>

        {/* Main Content */}
        <main className="col-md-10 p-4">
          <div
            className="d-flex justify-content-between
                        align-items-center flex-wrap gap-3 mb-4"
          >
            <div>
              <h3 className="fw-bold mb-1">Dashboard</h3>
              <p className="text-muted mb-0">
                Welcome back! Here's your overview.
              </p>
            </div>

            <Link to="/projects" className="btn btn-primary">
              + View Projects
            </Link>
          </div>

          {/* Statistics */}
          <div className="row g-3 mb-4">
            {cards.map((card) => (
              <div
                className="col-12 col-sm-6 col-lg-4
                                col-xl"
                key={card.title}
              >
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <p className="text-muted mb-2">{card.title}</p>

                    <h3
                      className={`fw-bold
                                            text-${card.color} mb-0`}
                    >
                      {card.value}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Projects */}
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div
                className="d-flex justify-content-between
                                align-items-center mb-3"
              >
                <h5 className="fw-bold mb-0">Recent Projects</h5>

                <Link to="/projects" className="text-decoration-none">
                  View all
                </Link>
              </div>

              {projects.length === 0 ? (
                <div className="text-center py-5">
                  <p className="text-muted">No projects found.</p>

                  <Link to="/projects" className="btn btn-primary btn-sm">
                    Create Project
                  </Link>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table align-middle">
                    <thead>
                      <tr>
                        <th>Project</th>
                        <th>Description</th>
                        <th>Created</th>
                        <th>Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {projects.slice(0, 5).map((project) => (
                        <tr key={project._id}>
                          <td className="fw-semibold">{project.name}</td>

                          <td className="text-muted">
                            {project.description || "-"}
                          </td>

                          <td>
                            {project.createdAt
                              ? new Date(project.createdAt).toLocaleDateString()
                              : "-"}
                          </td>

                          <td>
                            <Link
                              to={`/projects/${project._id}`}
                              className="btn btn-sm
                                                                    btn-outline-primary"
                            >
                              View
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
