import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const DashboardSidebar = () => {
  const location = useLocation();

  const navigation = [
    { name: 'Personal Info', href: '/dashboard/personal-info', icon: '👤' },
    { name: 'Projects', href: '/dashboard/projects', icon: '💼' },
    { name: 'Education', href: '/dashboard/education', icon: '🎓' },
    { name: 'Hobbies', href: '/dashboard/hobbies', icon: '⚡' },
    { name: 'Skills', href: '/dashboard/skills', icon: '🛠️' },
  ];

  return (
    <div className="w-64 h-50 bg-yellow-400 shadow-lg">
      <div className="p-4 border-b">
        <h2 className="text-lg font-semibold">Dashboard</h2>
      </div>
      <nav className="p-4">
        <ul className="space-y-2">
          {navigation.map((item) => (
            <li key={item.name}>
              <Link
                to={item.href}
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                  location.pathname === item.href
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default DashboardSidebar;