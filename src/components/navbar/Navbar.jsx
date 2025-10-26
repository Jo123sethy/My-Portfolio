import React from "react";
import { Link, NavLink } from "react-router-dom";
import { AiOutlineAliwangwang } from "react-icons/ai";


console.log("Navbar rendered")

const Navbar = () => {
  return (

    
    <nav className="bg-yellow-500 shadow-md py-4 px-10 flex justify-between items-center">
      {/* Logo */}
      <div className="text-2xl font-bold text-indigo-600 flex items-center space-x-0">
        
         <AiOutlineAliwangwang />
         <Link to="/">MyPortfolio
        </Link>
       
      </div>


      {/* Navigation Links */}
      <div className="flex space-x-8">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `font-medium ${
              isActive ? "text-indigo-600" : "text-gray-700 hover:text-indigo-600"
            }`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            `font-medium ${
              isActive ? "text-indigo-600" : "text-gray-700 hover:text-indigo-600"
            }`
          }
        >
          About
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `font-medium ${
              isActive ? "text-indigo-600" : "text-gray-700 hover:text-indigo-600"
            }`
          }
        >
          Contact
        </NavLink>

        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `font-medium ${
              isActive ? "text-indigo-600" : "text-gray-700 hover:text-indigo-600"
            }`
          }
        >
          Dashboard
        </NavLink>
      </div>

      {/* Auth Buttons */}
      <div className="flex space-x-4">
        <Link
          to="/login"
          className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-md hover:bg-indigo-600 hover:text-white transition"
        >
          Login
        </Link>
        <Link
          to="/register"
          className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
        >
          Register
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
