import React, { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppProvider";
import AddTask from "../components/AddTask";
import KanbanBoard from "../components/KanbanBoard";

const ProjectDetails = () => {
  const { axios } = useContext(AppContext);
  const { id } = useParams();

  const [loading, setLoading] = useState(true);
  const [project, setProject] = useState({
    members: [],
  });
  const [progress, setProgress] = useState(0);
  const [email, setEmail] = useState("");

  const handleFetch = async () => {
    try {
      const { data } = await axios.get(`/api/projects/${id}`);
      console.log("data:", data);
      if (data.status) {
        setProject(data.project);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  console.log("project", project);

  const handleProgress = async () => {
    try {
      const { data } = await axios.get(`/api/dashboard/project/${id}`);
      console.log("data:", data);
      if (data.status) {
        setProgress(data.progress);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const removeMember = async (userId) => {
    try {
      const { data } = await axios.delete(
        `/api/projects/members/${id}/${userId}`,
      );
      console.log("data:", data);
      if (data.status) {
        toast.success(data.message);
        handleFetch();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const handleEmail = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`/api/projects/members/${id}`, {
        email,
      });
      console.log("data:", data);

      if (data.status) {
        toast.success(data.message);
        setEmail("");
        handleFetch();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

    const handleTask = async () => {
    try {
      const { data } = await axios.get(`/api/projects/members/${id}`, {
        email,
      });
      console.log("data:", data);

      if (data.status) {
        toast.success(data.message);
        setEmail("");
        handleFetch();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  

  useEffect(() => {
    handleFetch();
    handleProgress();
  }, [id]);

  if (loading) return <p className="text-center mt-5">Loading project...</p>;

  return (
    <>
      <div className="container-fluid p-4">
        {/* Project Header */}
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <div className="d-flex justify-content-between mb-3">
              <h3 className="fw-bold">{project.name}</h3>

              {/* {isOwner && (
              <button className="btn btn-outline-primary btn-sm">
                Edit Project
              </button>
            )} */}
            </div>

            <p className="text-muted">{project.description}</p>

            <div className="row mt-4">
              <div className="col-md-6">
                <small className="text-muted">Start Date</small>
                <p className="fw-semibold">{project.startDate}</p>
              </div>

              <div className="col-md-6">
                <small className="text-muted">Deadline</small>
                <p className="fw-semibold">{project.endDate}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Project Progress */}
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h5 className="fw-bold mb-4">Project Progress</h5>

            <div className="d-flex justify-content-between mb-2">
              <h3 className="fw-bold">{progress.percentage}%</h3>
              {/* <span className="text-muted">
              {project.completedTasks} of {project.totalTasks} tasks completed
            </span> */}
            </div>

            <div className="progress mb-4" style={{ height: "10px" }}>
              <div
                className="progress-bar bg-success"
                style={{ width: `${progress.percentage}%` }}
              ></div>
            </div>

            {/* <div className="row g-3">
            <div className="col-md-4">
              <div className="bg-light rounded p-3">
                <h4>{project.totalTasks}</h4>
                <small className="text-muted">Total Tasks</small>
              </div>
            </div>

            <div className="col-md-4">
              <div className="bg-light rounded p-3">
                <h4 className="text-success">
                  {project.completedTasks}
                </h4>
                <small className="text-muted">Completed</small>
              </div>
            </div>

            <div className="col-md-4">
              <div className="bg-light rounded p-3">
                <h4 className="text-warning">{remainingTasks}</h4>
                <small className="text-muted">Remaining</small>
              </div>
            </div>
          </div> */}
          </div>
        </div>

        {/* Team Members */}
        <div className="col-lg-5">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between mb-3">
                <h5 className="fw-bold">Team Members</h5>

                {/* {isOwner && (
                  <button className="btn btn-primary btn-sm">
                    + Add Member
                  </button>
                )} */}
              </div>

              {project.members?.length > 0 ? (
                project.members.map((member) => (
                  <div
                    key={member._id}
                    className="d-flex align-items-center py-3 border-bottom"
                  >
                    <div
                      className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3"
                      style={{ width: "40px", height: "40px" }}
                    >
                      {member.userName.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <h6 className="mb-0">{member.userName}</h6>
                      <small className="text-muted">{member.email}</small>
                    </div>

                    <button
                      className="btn btn-sm btn-outline-danger ms-auto"
                      onClick={() => removeMember(member._id)}
                    >
                      Remove
                    </button>
                  </div>
                ))
              ) : (
                <p className="text-muted">No members added yet.</p>
              )}
            </div>
          </div>
        </div>

        {/* Tasks
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">

              <div className="d-flex justify-content-between mb-3">
                <h5 className="fw-bold">Project Tasks</h5>

              
              </div>

              {project.tasks.map((task) => (
                <div
                  key={task._id}
                  className="d-flex justify-content-between align-items-center border-bottom py-3"
                >
                  <span className="fw-medium">{task.title}</span>

                  <span
                    className={`badge ${
                      task.status === "Completed"
                           ? "bg-success"
                        : task.status === "In Progress"
                        ? "bg-primary"
                        : "bg-warning text-dark"
                    }`}
                  >
                    {task.status}
                  </span>
                </div>
              ))}

            </div>
          </div>
        </div> */}
        <div className="col-lg-7">
          <KanbanBoard  />
        </div>

        <div className="container py-4">
          <div className="mb-4">
            <h3 className="fw-bold">Add Team Member</h3>
            <p className="text-muted">
              Add an existing TaskFlow user to your project.
            </p>
          </div>

          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <form onSubmit={handleEmail}>
                <div className="mb-4">
                  <label className="form-label fw-semibold">Member Email</label>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter registered user's email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />

                  <small className="text-muted">
                    The user must already have a TaskFlow account.
                  </small>
                </div>

                <div className="d-flex justify-content-end gap-2">
                  <button type="submit" className="btn btn-primary">
                    Add Member
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <AddTask members={project.members} />
      </div>
    </>
  );
};

export default ProjectDetails;
