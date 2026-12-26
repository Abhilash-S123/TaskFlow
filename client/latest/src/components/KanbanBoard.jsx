
import "./KanbanBoard.css";

const KanbanBoard = () => {
  const columns = [
    {
      title: "Pending",
      count: 2,
      tasks: [
        {
          title: "Design Login Page",
          description: "Create a responsive login page.",
          priority: "High",
          assignee: "Abhilash",
          dueDate: "28 Dec 2026",
        },
        {
          title: "Create Navbar",
          description: "Build the main navigation bar.",
          priority: "Medium",
          assignee: "Rahul",
          dueDate: "29 Dec 2026",
        },
      ],
    },
    {
      title: "In Progress",
      count: 1,
      tasks: [
        {
          title: "Develop Dashboard",
          description: "Create dashboard with project statistics.",
          priority: "High",
          assignee: "Abhilash",
          dueDate: "30 Dec 2026",
        },
      ],
    },
    {
      title: "Completed",
      count: 1,
      tasks: [
        {
          title: "Setup Backend",
          description: "Configure Express and MongoDB.",
          priority: "Low",
          assignee: "Rahul",
          dueDate: "25 Dec 2026",
        },
      ],
    },
  ];

  return (
    <div className="kanban-board row g-3">
      {columns.map((column) => (
        <div className="col-lg-4 " key={column.title}>
          <div className="kanban-column">

            <div className="kanban-column-header">
              <h6>{column.title}</h6>
              <span>{column.count}</span>
            </div>

            {column.tasks.map((task, index) => (
              <div className="kanban-task" key={index}>
                <div className="d-flex justify-content-between">
                  <h6>{task.title}</h6>
                  <button className="task-delete">Delete</button>
                </div>

                <p>{task.description}</p>

                <span className={`priority priority-${task.priority.toLowerCase()}`}>
                  {task.priority}
                </span>

                <div className="task-meta mt-3">
                  <div>Assigned to: {task.assignee}</div>
                  <div>Due date: {task.dueDate}</div>
                </div>

                <div className="mt-3">
                  <label className="form-label small fw-semibold">
                    Update Status
                  </label>
                  <select className="form-select form-select-sm">
                    <option>Pending</option>
                    <option>In-progress</option>
                    <option>Completed</option>
                  </select>
                </div>
              </div>
            ))}

          </div>
        </div>
      ))}
    </div>
  );
};

export default KanbanBoard;
