import React, { useContext, useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { AppContext } from "../context/AppProvider";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Project = () => {
  const navigate = useNavigate();
  const { axios } = useContext(AppContext);

  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState([]);
  const [proName, setProjectName] = useState("");
  const [proDes, setProjectDes] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("/api/projects", {
        proName,
        proDes,
        endDate,
        startDate,
      });
      if (data.status) {
        toast.success(data.message);
        console.log("proj:", data.project);

        const proj = data.project;
        setProjects([...projects, { ...proj }]);
        setProjectName("");
        setProjectDes("");
        setStartDate("");
        setEndDate("");
      }
    } catch (error) {
      toast.error(error.response?.data?.message);
    }
  };

  const handleProjets = async () => {
      try {
        const { data } = await axios.get("/api/projects");
        console.log("data:", data);
        if (data.status) {
          setProjects(data.projects);
        }
      } catch (error) {
        toast.error(error.response.data.message);
      } finally {
        setLoading(false);
      }
    };
    
  useEffect(() => {
    handleProjets();
  }, []);

  if (loading) return <p className="text-center mt-5">Loading projects...</p>;

  return (
    <>
      <Navbar />

      <div className="container-fluid">
        <div className="row">
          <div className="col-md-3 col-lg-2 p-0">
            <Sidebar />
          </div>

          <main className="col-md-9 col-lg-10 p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h3 className="fw-bold mb-1">My Projects</h3>
                <p className="text-muted mb-0">
                  Manage and track all your projects.
                </p>
              </div>
            </div>
            <div className="row g-4">
              {projects.map((project) => (
                <div className="col-md-6 col-xl-4" key={project._id}>
                  <div className="card border-0 shadow-sm h-100">
                    <div className="card-body p-4">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <h5 className="fw-bold mb-0">{project.name}</h5>
                      </div>

                      <p className="text-muted small">{project.description}</p>

                      <div className="d-flex justify-content-between small text-muted mb-3">
                        {/* <span>{project.members} Members</span> */}
                        <span>Due: {project.endDate}</span>
                      </div>

                      <hr />

                      <button
                        className="btn btn-outline-primary btn-sm w-100"
                        onClick={() => navigate(`/project/${project._id}`)}
                      >
                        View Project
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="container py-4">
              <div className="mb-4">
                <h3 className="fw-bold">Create Project</h3>
                <p className="text-muted">
                  Add a new project to your workspace.
                </p>
              </div>

              <div className="card border-0 shadow-sm">
                <div className="card-body p-4 p-md-5">
                  <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                      <label className="form-label fw-semibold">
                        Project Name
                      </label>

                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Enter project name"
                        value={proName}
                        onChange={(e) => setProjectName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="mb-4">
                      <label className="form-label fw-semibold">
                        Description
                      </label>

                      <textarea
                        name="description"
                        className="form-control"
                        rows="4"
                        placeholder="Describe your project"
                        value={proDes}
                        onChange={(e) => setProjectDes(e.target.value)}
                        required
                      />
                    </div>

                    <div className="row">
                      <div className="col-md-6 mb-4">
                        <label className="form-label fw-semibold">
                          Start Date
                        </label>

                        <input
                          type="date"
                          name="startDate"
                          className="form-control"
                          value={startDate}
                          onChange={(e) => setStartDate(e.target.value)}
                          required
                        />
                      </div>

                      <div className="col-md-6 mb-4">
                        <label className="form-label fw-semibold">
                          End Date
                        </label>

                        <input
                          type="date"
                          name="endDate"
                          className="form-control"
                          value={endDate}
                          onChange={(e) => setEndDate(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="d-flex justify-content-end gap-2">
                      <button type="submit" className="btn btn-primary px-4">
                        Create Project
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default Project;
