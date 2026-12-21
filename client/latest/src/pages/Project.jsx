import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Project = () => {
  const projects = [
    {
      _id: 1,
      name: "Website Development",
      description: "Developing a responsive company website using MERN stack.",
      members: 3,
      deadline: "30 Dec 2026"
    },
    {
      _id: 2,
      name: "E-commerce Application",
      description:
        "Building an online shopping platform with payment integration.",
      members: 4,
      deadline: "05 Jan 2027",
     
    },
  ];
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
                        <span>{project.members} Members</span>
                        <span>Due: {project.deadline}</span>
                      </div>

                      <hr />

                      <button className="btn btn-outline-primary btn-sm w-100">
                        View Project
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default Project;
