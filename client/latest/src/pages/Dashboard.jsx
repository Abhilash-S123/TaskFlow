import React, { useContext, useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { AppContext } from "../context/AppProvider";
import toast from "react-hot-toast";

const Dashboard = () => {
  const { axios } = useContext(AppContext);
  const [dashboard, setDashboard] = useState({
    tasksCount: 0,
    pendingCount: 0,
    completedCount: 0,
    inProgressCount: 0,
    totalProject: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleFetch = async () => {
      try {
        const { data } = await axios.get("/api/dashboard");
        console.log("data:", data);
        if (data.status) {
          setDashboard(data.count);
        }
      } catch (error) {
        toast.error(error.response.data.message);
      } finally {
        setLoading(false);
      }
    };
    handleFetch();
  }, []);
  const stats = [
    {
      title: "Total Projects",
      count: dashboard.totalProject,
      description: "All your projects",
      color: "primary",
    },
    {
      title: "Total Tasks",
      count: dashboard.tasksCount,
      description: "Tasks across projects",
    },
    {
      title: "In Progress",
      count: dashboard.inProgressCount,
      description: "Currently working",
    },
    {
      title: "Completed",
      count: dashboard.completedCount,
      description: "Successfully completed",
    },
    {
      title: "Pending",
      count: dashboard.pendingCount,
      description: "Pending tasks",
    },
  ];

  if (loading) return <p className="text-center mt-5">Loading dashboard...</p>;
  return (
    <>
      <Navbar />

      <div className="container-fluid">
        <div className="row">
          <div className="col-md-3 col-lg-2 p-0">
            <Sidebar />
          </div>

          <main className="col-md-9 col-lg-10 p-4">
            <div className="row g-4">
              {stats.map((item, index) => (
                <div className="col-sm-6 col-xl-3" key={index}>
                  <div className="card border-0 shadow-sm h-100">
                    <div className="card-body p-4">
                      <p className="text-muted mb-2">{item.title}</p>

                      <h2 className="fw-bold mb-2">{item.count}</h2>

                      <small className="text-muted">{item.description}</small>                  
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

export default Dashboard;
