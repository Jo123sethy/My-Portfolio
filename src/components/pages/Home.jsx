import React, { useState, useEffect } from "react";
import { AiFillHtml5, AiFillGithub } from "react-icons/ai";
import { FaReact, FaCss3Alt, FaJava } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const iconMap = {
  html: <AiFillHtml5 className="text-6xl" />,
  css: <FaCss3Alt className="text-6xl" />,
  react: <FaReact className="text-6xl" />,
  java: <FaJava className="text-6xl" />,
  github: <AiFillGithub className="text-6xl" />,
};

const Home = () => {
  const [userData, setUserData] = useState({
    personalInfo: {
      name: "Your Name",
      title: "A Frontend Developer | React Enthusiast | Lifelong Learner",
      email: "",
      phone: "",
      location: "",
      bio: "Passionate frontend developer with experience in React and modern web technologies."
    },
    education: [],
    hobbies: [],
    skills: [],
    projects: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const userId = localStorage.getItem("userId");

  const fetchData = async () => {
    if (!userId) {
      setError("User not logged in. Please log in to view your portfolio.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`http://localhost:3000/portfolios/${userId}`);
      setUserData(response.data);
    } catch (err) {
      console.error("Error fetching portfolio data:", err);
      setError("Failed to load portfolio data. Please try again.");
      toast.error("Failed to load portfolio data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [userId]);

  if (loading) return <div className="text-center py-20">Loading portfolio...</div>;
  if (error) return <div className="text-center py-20 text-red-500">{error}</div>;

  const { personalInfo, education, hobbies, skills, projects } = userData;


    
{skills && skills.length > 0 ? (
  skills.map((skill, index) => (
    <div key={index} className="flex flex-col items-center gap-2">
      {skill.icon && iconMap[skill.icon.toLowerCase()]}
      <span>{skill.name}{skill.level ? ` (${skill.level})` : ""}</span>
    </div>
  ))
) : (
  <p className="text-center text-gray-500">No skills added yet.</p>
)}
  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-32 px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Hello, I'm <span className="text-yellow-400">{personalInfo?.name || "Your Name"}</span>
        </h1>
        <p className="text-4xl font-bold md:text-2xl mb-8">{personalInfo?.title || "A Frontend Developer | React Enthusiast | Lifelong Learner"}</p>
        <p className="text-lg mb-8">{personalInfo?.bio || "Passionate frontend developer with experience in React and modern web technologies."}</p>
        <Link
          to="/contact"
          className="inline-block px-6 py-3 bg-yellow-400 text-indigo-800 font-semibold rounded-lg shadow-lg hover:bg-yellow-300 transition"
        >
          Contact Me
        </Link>
      </section>

      {/* Skills Section (Now Dynamic) */}
      <section className="container mx-auto px-4 md:px-8">
        <h2 className="text-3xl font-bold text-center mb-10">My Skills</h2>
        <div className="flex flex-wrap justify-center gap-8 text-indigo-600">
          {skills && skills.length > 0 ? (
            skills.map((skill, index) => (
              <div key={index} className="flex flex-col items-center gap-2">
                {skill.icon && iconMap[skill.icon.toLowerCase()]}
                <span>{skill.name}{skill.level ? ` (${skill.level})` : ""}</span>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500">No skills added yet.</p>
          )}
        </div>
      </section>

      {/* Education Section */}
      <section className="container mx-auto px-4 md:px-8">
        <h2 className="text-3xl font-bold text-center mb-10">Education</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {education && education.length > 0 ? (
            education.map((edu, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-semibold mb-2">{edu?.degree || "Degree"}</h3>
                <p className="text-gray-600 mb-2">{edu?.institution || "Institution"} - {edu?.year || "Year"}</p>
                <p>{edu?.description || "Description"}</p>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500">No education details added yet.</p>
          )}
        </div>
      </section>

      {/* Hobbies Section */}
      <section className="bg-slate-100 py-20 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Hobbies & Interests</h2>
        <div className="container mx-auto flex flex-wrap justify-center gap-4">
          {hobbies && hobbies.length > 0 ? (
            hobbies.map((hobby, index) => (
              <span key={index} className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full">
                {hobby}
              </span>
            ))
          ) : (
            <p className="text-gray-500">No hobbies added yet.</p>
          )}
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="container mx-auto px-4 md:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects && projects.length > 0 ? (
            projects.map((project, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
                <h3 className="text-xl font-semibold mb-2">{project?.title || "Project Title"}</h3>
                <p className="mb-4 text-gray-600">{project?.description || "Description"}</p>
                <div className="flex justify-between items-center">
                  <a
                    href={project?.codeUrl || "#"}
                    className="text-indigo-600 font-medium hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Code
                  </a>
                  <a
                    href={project?.demoUrl || "#"}
                    className="bg-indigo-600 text-white px-3 py-1 rounded-md hover:bg-indigo-700 transition"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500">No projects added yet.</p>
          )}
        </div>
      </section>

      {/* Refresh Button */}
      <div className="text-center py-10">
        <button
          onClick={fetchData}
          className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
        >
          Go to Top
        </button>
      </div>
    </div>
  );
};

export default Home;
