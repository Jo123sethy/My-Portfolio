import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Root from "../layout/Root";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Login from "../login/Login";
import Dashboard from "../dashboard/Dashboard";
import ProtectedRouting from "../protectedrouting/ProtectedRouting";
import Registration from '../registration/Registration';
import PersonalInfoEdit from '../dashboard/PersonalInfoEdit';
import ProjectEdit from '../dashboard/ProjectEdit';
import EducationEdit from '../dashboard/EducationEdit';
import HobbiesEdit from '../dashboard/HobbiesEdit';
import Skill from '../dashboard/Skill';

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Registration/>},
      {
        path: "/dashboard",
        element: <ProtectedRouting><Dashboard /></ProtectedRouting>,
        children: [
          { path: "personal-info", element: <PersonalInfoEdit /> },
          { path: "projects", element: <ProjectEdit /> },
          { path: "skills", element: <Skill/>},
          { path: "education", element: <EducationEdit /> },
          { path: "hobbies", element: <HobbiesEdit /> },
          { index: true, element: <PersonalInfoEdit /> } // Default dashboard page
        ]
      }
    ]
  }
]);

const Routing = () => <RouterProvider router={router} />

export default Routing;