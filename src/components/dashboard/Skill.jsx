import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const Skill = () => {
  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState({ name: '', level: '' });
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem('userId');

  // Fetch user's current skills from backend
  useEffect(() => {
    const fetchData = async () => {
      if (!userId) {
        toast.error("User not logged in. Please log in again.");
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(`http://localhost:3000/portfolios/${userId}`);
        const userData = response.data;
        setSkills(userData.skills || []);
      } catch (error) {
        console.error('Error fetching skills:', error);
        toast.error('Failed to load skills.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId]);

  // Add a new skill
  const addSkill = () => {
    if (newSkill.name.trim() && !skills.some(skill => skill.name.toLowerCase() === newSkill.name.trim().toLowerCase())) {
      setSkills([...skills, newSkill]);
      setNewSkill({ name: '', level: '' });
    } else {
      toast.warning('Skill already exists or name is empty.');
    }
  };

  // Remove a skill by index
  const removeSkill = (index) => {
    const updatedSkills = skills.filter((_, i) => i !== index);
    setSkills(updatedSkills);
  };

  // Save skills to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userId) {
      toast.error("User not logged in. Please log in again.");
      return;
    }

    try {
      const currentResponse = await axios.get(`http://localhost:3000/portfolios/${userId}`);
      const currentData = currentResponse.data;

      const updatedData = {
        ...currentData,
        skills
      };

      await axios.put(`http://localhost:3000/portfolios/${userId}`, updatedData);
      toast.success('Skills saved successfully!');
    } catch (error) {
      console.error('Error saving skills:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to save skills.';
      toast.error(`Failed to save: ${errorMessage}`);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-6">
            Manage Your Skills
          </h3>

          <form onSubmit={handleSubmit}>
            {/* Add new skill form */}
            <div className="mb-6">
              <label htmlFor="newSkill" className="block text-sm font-medium text-gray-700 mb-2">
                Add New Skill
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  id="newSkill"
                  value={newSkill.name}
                  onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                  className="flex-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Enter a skill name"
                />
                     <select
                         value={newSkill.icon}
                         onChange={e => setNewSkill({ ...newSkill, icon: e.target.value })}
                         className="border px-4 py-2 rounded"
                       >                     
                       <option value="">Select Icon</option>
                       <option value="html">HTML5</option>
                       <option value="css">CSS3</option>
                       <option value="react">React</option>
                       <option value="java">Java</option>
                       <option value="github">GitHub</option>
                      </select>

                <input
                  type="text"
                  value={newSkill.level}
                  onChange={(e) => setNewSkill({ ...newSkill, level: e.target.value })}
                  className="w-1/3 block border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Level (e.g., Beginner, Intermediate, Expert)"
                />
                <button
                  type="button"
                  onClick={addSkill}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700"
                >
                  Add
                </button>
              </div>
            </div>

            {/* List of current skills */}
            <div className="mb-6">
              <h4 className="text-md font-medium text-gray-900 mb-3">Current Skills</h4>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full"
                  >
                    <span>{skill.name} - {skill.level}</span>
                    <button
                      type="button"
                      onClick={() => removeSkill(index)}
                      className="text-indigo-600 hover:text-indigo-800"
                    >
                      ×
                    </button>
                  </div>
                ))}
                {skills.length === 0 && (
                  <p className="text-gray-500 italic">No skills added yet.</p>
                )}
              </div>
            </div>

            {/* Submit button */}
            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
              >
                Save Skills
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Skill;
