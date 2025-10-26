import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { generateToken, saveToken } from "../auth/Auth";
import axios from "axios";

const Registration = () => {
  const [form, setForm] = useState({
    username: "",
    password: "",
    highestQualification: "",
    percentage: "",
    admissionYear: "",
    passoutYear: "",
    collegeName: "",
    state: "",
    district: "",
    country: "",
    collegeRegNo: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Validation
    for (const key in form) {
      if (!form[key]) {
        toast.error(`Please fill ${key}`);
        return;
      }
    }

    try {
      const response = await axios.get("http://localhost:3000/portfolios");
      let registeredUsers = response.data.portfolios;
      if (!registeredUsers && Array.isArray(response.data)) {
        registeredUsers = response.data;
      }
      registeredUsers = registeredUsers || [];

      const exists = registeredUsers.find(
        (u) =>
          u.username === form.username &&
          u.collegeRegNo === form.collegeRegNo
      );

      if (exists) {
        toast.error("User already exists. Try logging in.");
        return navigate("/login");
      }

      // ✅ Post new user
      const postResponse = await axios.post("http://localhost:3000/portfolios", form);
      const newUser = postResponse.data; // Should include id
      console.log("New user created:", newUser); // Debug: Check if id is present

      // ✅ Store userId in localStorage
      if (newUser.id) {
        localStorage.setItem("userId", newUser.id);
        console.log("User ID stored after registration:", newUser.id);
      } else {
        // Fallback: Fetch all and find by username
        const allResponse = await axios.get("http://localhost:3000/portfolios");
        let allUsers = allResponse.data.portfolios || allResponse.data;
        const foundUser = allUsers.find(u => u.username === form.username);
        if (foundUser) {
          localStorage.setItem("userId", foundUser.id);
          console.log("User ID stored via fallback:", foundUser.id);
        }
      }

      const token = generateToken(newUser);
      saveToken(token);

      toast.success("Registration successful!");
      navigate("/dashboard");
    } catch (error) {
      console.error("Registration error:", error);
      const errorMessage = error.response?.data?.message || "An error occurred during registration. Please try again.";
      toast.error(errorMessage);
    }
  };



  return (
    <section className="flex justify-center items-center py-12">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-4xl bg-white p-8 rounded-xl shadow-md space-y-6"
      >
        <h2 className="text-3xl font-bold text-center text-indigo-600">
          Register
        </h2>

        {/* Username */}
        <div>
          <label className="block text-gray-700 mb-2">Name</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-gray-700 mb-2">Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        {/* Highest Qualification */}
        <div>
          <label className="block text-gray-700 mb-2">
            Highest Qualification
          </label>
          <input
            type="text"
            name="highestQualification"
            value={form.highestQualification}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        {/* Percentage */}
        <div>
          <label className="block text-gray-700 mb-2">Percentage</label>
          <input
            type="number"
            name="percentage"
            value={form.percentage}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        {/* Admission Year */}
        <div>
          <label className="block text-gray-700 mb-2">Admission Year</label>
          <input
            type="number"
            name="admissionYear"
            value={form.admissionYear}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        {/* Passout Year */}
        <div>
          <label className="block text-gray-700 mb-2">Passout Year</label>
          <input
            type="number"
            name="passoutYear"
            value={form.passoutYear}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        {/* College Name */}
        <div>
          <label className="block text-gray-700 mb-2">College Name</label>
          <input
            type="text"
            name="collegeName"
            value={form.collegeName}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        {/* State */}
        <div>
          <label className="block text-gray-700 mb-2">State</label>
          <input
            type="text"
            name="state"
            value={form.state}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        {/* District */}
        <div>
          <label className="block text-gray-700 mb-2">District</label>
          <input
            type="text"
            name="district"
            value={form.district}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        {/* Country */}
        <div>
          <label className="block text-gray-700 mb-2">Country</label>
          <input
            type="text"
            name="country"
            value={form.country}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        {/* College Registration Number */}
        <div>
          <label className="block text-gray-700 mb-2">
            College Registration Number
          </label>
          <input
            type="text"
            name="collegeRegNo"
            value={form.collegeRegNo}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Register
        </button>

        <p className="text-center text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </section>
  );
};

export default Registration;
