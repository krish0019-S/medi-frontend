import React from 'react';
import { useNavigate } from 'react-router';

const Topbar = () => {
  const navigate = useNavigate();

  // Handler that only navigates
  function doNavigate3(path) {
    navigate("/" + path);
  }

  return (
    <div>
      <nav className="flex items-center justify-between px-6 py-4 shadow-sm bg-white">
        <div className="flex items-center gap-2">
          <img
            src="medi-logo.jpg"
            alt="Logo"
            className="w-10 h-10 rounded-full"
          />
          <h1 className="text-xl font-bold text-indigo-600">Donor Medicine</h1>
        </div>
        <div className="flex gap-4">
          <a href="#" className="text-gray-700 hover:text-indigo-600">
            Home
          </a>
          <a href="#" className="text-gray-700 hover:text-indigo-600">
            About
          </a>
          <a
            href="#"
            className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-green-700"
            onClick={() => doNavigate3("Login")}
          >
            Login
          </a>
          <a
            href="#"
            className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-red-700"
            onClick={() => doNavigate3("Signup")}
          >
            Signup
          </a>
        </div>
      </nav>
    </div>
  );
};

export default Topbar;
