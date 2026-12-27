import toast from "react-hot-toast";
import "./KanbanBoard.css";
import { useContext } from "react";
import { AppContext } from "../context/AppProvider";
import { useState } from "react";

const KanbanBoard = ({ tasks, handleTasks }) => {
  const { axios } = useContext(AppContext);

  const [status, setStatus] = useState("");

  const handleDelete = async (id) => {
    try {
      const { data } = await axios.delete(
        `/api/projects/members/task/delete/${id}`,
      );

      if (data.status) {
        toast.success(data.message);
        handleTasks();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const handleUpdateStatus = async (id) => {
    try {
      const { data } = await axios.patch(
        `/api/projects/members/task/update/${id}`,
        { status },
      );

      if (data.status) {
        toast.success(data.message);
        handleTasks();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="kanban-board row g-3">
      {tasks.map((task) => (
        <div className="col-lg-4 " key={task._id}>
          <div className="kanban-column">
            <div className="kanban-task">
              <div className="d-flex justify-content-between">
                <h6>{task.title}</h6>
                <button
                  onClick={() => handleDelete(task._id)}
                  className="task-delete"
                >
                  Delete Task
                </button>
              </div>

              <p>{task.description}</p>

              <span
                className={`priority priority-${task.status.toLowerCase()}`}
              >
                {task.status}
              </span>

              <span
                className={`priority priority-${task.priority.toLowerCase()}`}
              >
                {task.priority}
              </span>

              <div className="task-meta mt-3">
                <div>Assigned to: {task.assignee.userName}</div>
                <div>Due date: {task.dueDate}</div>
              </div>

              <div className="mt-3">
                <label className="form-label small fw-semibold">
                  Update Status
                </label>
                <select
                  className="form-select form-select-sm"
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option>Pending</option>
                  <option>In-progress</option>
                  <option>Completed</option>
                </select>
                <button
                  onClick={() => handleUpdateStatus(task.assignee._id)}
                  className="btn btn-outline-success mt-2"
                >
                  Update Task
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default KanbanBoard;
