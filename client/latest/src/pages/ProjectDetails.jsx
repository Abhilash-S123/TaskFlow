import React, { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppProvider";

const ProjectDetails = () => {
  const { axios } = useContext(AppContext);
  const [loading, setLoading] = useState(true);
  const [project, setProject] = useState({});
  const { id } = useParams();
  useEffect(() => {
    const handleFetch = async () => {
      try {
        const { data } = await axios.get(`/api/projects/${id}`);
        console.log("data:", data);
        if (data.status) {
          setProject(data.project);
        }
      } catch (error) {
        toast.error(error.response.data.message);
      } finally {
        setLoading(false);
      }
    };
    handleFetch();
  }, []);

  if (loading) return <p className="text-center mt-5">Loading project...</p>;

  return (
    <>
      <h1>{project.name}</h1>
      <h2>{project.description}</h2>
    </>
  );
};

export default ProjectDetails;
