import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const HobbiesEdit = () => {
  const [hobbies, setHobbies] = useState([]);
  const [newHobby, setNewHobby] = useState('');
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem('userId');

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
        setHobbies(userData.hobbies || []);
      } catch (error) {
        console.error('Error fetching hobbies:', error);
        toast.error('Failed to load hobbies.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [userId]);

  const addHobby = () => {
    if (newHobby.trim() && !hobbies.includes(newHobby.trim())) {
      setHobbies([...hobbies, newHobby.trim()]);
      setNewHobby('');
    }
  };

  const removeHobby = (index) => {
    const updatedHobbies = hobbies.filter((_, i) => i !== index);
    setHobbies(updatedHobbies);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userId) {
      toast.error("User not logged in. Please log in again.");
      return;
    }

    try {
      // Fetch current user data
      const currentResponse = await axios.get(`http://localhost:3000/portfolios/${userId}`);
      const currentData = currentResponse.data;

      // Merge updates
      const updatedData = {
        ...currentData,
        hobbies
      };

      // PUT the full updated object
      await axios.put(`http://localhost:3000/portfolios/${userId}`, updatedData);
      toast.success('Hobbies saved successfully!');
    } catch (error) {
      console.error('Error saving hobbies:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to save hobbies.';
      toast.error(`Failed to save: ${errorMessage}`);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-6">
            Hobbies & Interests
          </h3>

          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label htmlFor="newHobby" className="block text-sm font-medium text-gray-700 mb-2">
                Add New Hobby
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  id="newHobby"
                  value={newHobby}
                  onChange={(e) => setNewHobby(e.target.value)}
                  className="flex-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Enter a hobby or interest"
                />
                <button
                  type="button"
                  onClick={addHobby}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700"
                >
                  Add
                </button>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-md font-medium text-gray-900 mb-3">Current Hobbies</h4>
              <div className="flex flex-wrap gap-2">
                {hobbies.map((hobby, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full"
                  >
                    <span>{hobby}</span>
                    <button
                      type="button"
                      onClick={() => removeHobby(index)}
                      className="text-indigo-600 hover:text-indigo-800"
                    >
                      ×
                    </button>
                  </div>
                ))}
                {hobbies.length === 0 && (
                  <p className="text-gray-500 italic">No hobbies added yet.</p>
                )}
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Save Hobbies
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default HobbiesEdit;