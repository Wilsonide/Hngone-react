import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Menu, X } from "lucide-react"; // hamburger and close icons

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // NEW: mobile menu toggle

  useEffect(() => {
    const session = localStorage.getItem("ticketapp_session");
    setIsLoggedIn(!!session);
  }, []);

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out?")) {
      localStorage.removeItem("ticketapp_session");
      toast.success("You have been logged out");
      setIsLoggedIn(false);
      navigate("/");
    }
  };

  const linkClasses = ({ isActive }: { isActive: boolean }) =>
    `block font-medium transition ${
      isActive
        ? "text-blue-600 border-b-2 border-blue-600"
        : "text-gray-700 hover:text-blue-600"
    } pb-1`;

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-[1440px] mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <NavLink
          to="/"
          className="text-2xl font-bold text-blue-700 hover:text-blue-800 transition"
        >
          TicketApp_react
        </NavLink>

        {/* Hamburger button for mobile */}
        <button
          className="md:hidden text-gray-700 hover:text-blue-600 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Links (desktop) */}
        <div className="hidden md:flex items-center gap-6">
          <NavLink to="/" className={linkClasses}>
            Home
          </NavLink>
          <NavLink to="/dashboard" className={linkClasses}>
            Dashboard
          </NavLink>
          <NavLink to="/tickets" className={linkClasses}>
            Tickets
          </NavLink>

          {/* Auth Button */}
          <div>
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
              >
                Logout
              </button>
            ) : (
              <NavLink
                to="/auth/login"
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
              >
                Login
              </NavLink>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu (Dropdown) */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-6 py-4 flex flex-col gap-4">
          <NavLink
            to="/"
            className={linkClasses}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/dashboard"
            className={linkClasses}
            onClick={() => setMenuOpen(false)}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/tickets"
            className={linkClasses}
            onClick={() => setMenuOpen(false)}
          >
            Tickets
          </NavLink>

          {isLoggedIn ? (
            <button
              onClick={() => {
                handleLogout();
                setMenuOpen(false);
              }}
              className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
            >
              Logout
            </button>
          ) : (
            <NavLink
              to="/auth/login"
              onClick={() => setMenuOpen(false)}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition text-center"
            >
              Login
            </NavLink>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
