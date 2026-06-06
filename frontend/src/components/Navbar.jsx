import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBars,
  FaTimes,
  FaRobot,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";

export default function Navbar({ dark, setDark }) {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const location = useLocation();
  const token = localStorage.getItem("token");
  const isLoggedIn = !!token;

  const navItems = [
    { name: "Journey", path: "/journey" },
    { name: "Experiences", path: "/experiences" },
    { name: "Reviews", path: "/reviews/:place" },
  ];

  const closeMenu = () => setOpen(false);

  const isActive = (path) => location.pathname === path;
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login"; // redirect
  };

  return (
    <>
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-black/35 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            {/* LOGO ICON BOX */}
            <div className="p-2 rounded-xl bg-gradient-to-r from-blue-500 to-orange-500 shadow-lg group-hover:scale-110 transition">
              <FaRobot className="text-white text-lg" />
            </div>

            {/* TEXT SECTION */}
            <div className="leading-tight">
              <h1 className="text-xl font-extrabold tracking-wide text-white">
                YATRA GURU
              </h1>

              <p className="text-[11px] text-blue-200">
                यात्रा गुरु • AI Travel Companion
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-2">
            {navItems.map((item, i) => (
              <Link
                key={i}
                to={item.path}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  isActive(item.path) && item.name === "Login"
                    ? "bg-blue-600 text-white"
                    : "text-white/90 hover:bg-white/10"
                }`}
              >
                {item.name}
              </Link>
            ))}

            {/* 🔥 AUTH BASED UI */}
            {!isLoggedIn ? (
              <Link
                to="/login"
                className="px-4 py-2 rounded-full text-sm font-medium bg-blue-600 text-white"
              >
                Login
              </Link>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
                >
                  <FaUserCircle className="text-xl" />
                </button>

                {/* 🔽 DROPDOWN */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-40 bg-white rounded-xl shadow-lg overflow-hidden z-50">
                    <Link
                      to="/dashboard"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Dashboard
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-100"
                    >
                      <FaSignOutAlt className="inline mr-2" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </nav>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden text-white text-2xl"
          >
            <FaBars />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28 }}
              className="fixed top-0 right-0 h-full w-[82%] max-w-sm bg-white z-50 md:hidden shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 h-16 border-b">
                <div className="flex items-center gap-2">
                  <FaRobot className="text-blue-600" />
                  <span className="font-bold text-slate-800">YATRA GURU</span>
                </div>

                <button onClick={closeMenu} className="text-2xl text-slate-700">
                  <FaTimes />
                </button>
              </div>

              {/* Items */}
              <div className="p-5 space-y-3">
                {navItems.map((item, i) => (
                  <Link
                    key={i}
                    to={item.path}
                    onClick={closeMenu}
                    className={`block rounded-2xl px-4 py-3 font-medium transition ${
                      isActive(item.path) && item.name === "Login"
                        ? "bg-blue-600 text-white"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}

                {/* 🔥 AUTH BASED MOBILE */}
                {!isLoggedIn ? (
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="block rounded-2xl px-4 py-3 font-medium bg-blue-600 text-white"
                  >
                    Login
                  </Link>
                ) : (
                  <div className="relative">
                    <button
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/10 hover:bg-white/20"
                    >
                      <FaUserCircle className="text-xl" />
                    </button>

                    {/* 🔽 DROPDOWN */}
                    {dropdownOpen && (
                      <div className="absolute right-0 mt-2 w-40 bg-white rounded-xl shadow-lg overflow-hidden z-50">
                        <Link
                          to="/dashboard"
                          onClick={() => setDropdownOpen(false)}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Dashboard
                        </Link>

                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-100"
                        >
                          <FaSignOutAlt />
                          Logout
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
