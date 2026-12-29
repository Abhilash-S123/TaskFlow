import React, { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppProvider";
import AddTask from "../components/AddTask";
import KanbanBoard from "../components/KanbanBoard";

const ProjectDetails = () => {
  const { axios, user } = useContext(AppContext);
  const { id } = useParams();

  const [loading, setLoading] = useState(true);
  const [project, setProject] = useState({
    members: [],
  });
  const [progress, setProgress] = useState(0);
  const [email, setEmail] = useState("");
  const [tasks, setTasks] = useState([]);

  console.log('userfrontend', user);

  const handleFetch = async () => {
    try {
      const { data } = await axios.get(`/api/projects/${id}`);

      if (data.status) {
        setProject(data.project); 
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleProgress = async () => {
    try {
      const { data } = await axios.get(`/api/dashboard/project/${id}`);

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

      if (data.status) {
        toast.success(data.message);
        setEmail("");
        handleFetch();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const handleTasks = async () => {
    try {
      const { data } = await axios.get(
        `/api/projects/members/task/kanban/${id}`,
      );
      console.log("Tasks:", data.tasks);

      if (data.status) {
        setTasks(data.tasks);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    handleFetch();
    handleProgress();
    handleTasks();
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
            </div>

            <div className="progress mb-4" style={{ height: "10px" }}>
              <div
                className="progress-bar bg-success"
                style={{ width: `${progress.percentage}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Team Members */}
        <p>user{user}</p>
        <p>projectuser{project.owner._id}</p>
        {user === project.owner._id && (
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between mb-3">
                  <h5 className="fw-bold">Team Members</h5>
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
        )}

        <div className="col-lg-12">
          <KanbanBoard tasks={tasks} handleTasks={handleTasks} />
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

        <AddTask members={project.members} handleTasks={handleTasks} />
      </div>
    </>
  );
};

export default ProjectDetails;
