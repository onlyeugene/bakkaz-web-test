import React, { useState } from "react";
import Logo from "../assets/Logo.svg";
import { Link } from "react-router-dom";

const Header: React.FC = () => {
  const [activeTab, setActiveTab] = useState("Home");

  const navItems = [
    { name: "Category", path: "/category" },
    { name: "Following", path: "/following" },
    { name: "Scheduled Movies", path: "/scheduled" },
    { name: "Saved List", path: "/saved" },
  ];

  return (
    <header className="w-full bg-black py-4 px-8 flex items-center justify-between border-b border-white/5">
      <div className="flex items-center gap-12">
        <Link to="/" className="flex-shrink-0">
          <img src={Logo} alt="" className="w-36" />
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setActiveTab(item.name)}
              className={`text-sm font-medium transition-colors duration-200 ${
                activeTab === item.name
                  ? "text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>

      {/* Right side icons */}
      <div className="flex items-center gap-6">
        <button className="text-white/80 hover:text-white transition-colors">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>

        <div className="w-8 h-8 rounded-full bg-[#E5E7EB] border border-white/10 cursor-pointer hover:opacity-80 transition-opacity" />
      </div>
    </header>
  );
};

export default Header;
