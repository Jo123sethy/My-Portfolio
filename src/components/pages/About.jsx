import axios from "axios";
import { useEffect, useState } from "react";

const About = () => {
const [personalInfo, setPersonalInfo] = useState({ name: 'Your Name', resume: '#' });
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const fetchUser = async () => {
      if (!userId) return;
      try {
        const res = await axios.get(`http://localhost:3000/portfolios/${userId}`);
      setPersonalInfo({
        name: res.data?.personalInfo?.name || "Your Name",
        resume: res.data?.personalInfo?.resume || "#"
      });
          } catch (err) {
        setPersonalInfo({ name: "Your Name", resume: "#" });
      }
    };
    fetchUser();
  }, [userId]);

  return (
    <section className="container mx-auto px-4 md:px-8 py-20">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-8 text-indigo-700">
        About Me
      </h1>

      <div className="max-w-4xl mx-auto space-y-6 text-gray-700 text-lg md:text-xl">
        <p>
          Hi! I'm <span className="font-semibold text-indigo-600">{personalInfo.name}</span>, a passionate frontend developer specializing in React and modern web technologies. I love building clean, responsive, and interactive user interfaces.
        </p>
        <p>
          I have experience working on projects ranging from simple websites to complex single-page applications. I enjoy learning new technologies and continuously improving my skills.
        </p>
        <p>
          When I'm not coding, I enjoy reading tech blogs, exploring new frameworks, and contributing to open-source projects.
        </p>
      </div>

      <div className="mt-12 flex justify-center gap-6">
         <a
           href={personalInfo.resume || "#"}
           className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow-md          hover:bg-indigo-700 transition"
           target="_blank"
           rel="noopener noreferrer"
           download
         >
           Download Resume
         </a>

        <a
          href="/contact"
          className="px-6 py-3 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-100 transition"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
};

export default About;
