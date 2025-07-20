import { NavLink } from "react-router-dom";
import { useState } from "react";
import useAuth from "../../../hooks/useAuth";
import useUserRole from "../../../hooks/useUserRole";

const Navbar = () => {
  const { user, logout } = useAuth();
  const [loading, setLoading] = useState(false);
  const { role } = useUserRole(); // Get the role (tourist/admin/tourGuide)

  const navLinkClass = ({ isActive }) =>
    isActive ? "text-primary font-semibold" : "hover:text-primary";

  const navItems = (
    <>
      <li><NavLink to="/" className={navLinkClass}>Home</NavLink></li>
      <li><NavLink to="/community" className={navLinkClass}>Community</NavLink></li>
      <li><NavLink to="/about" className={navLinkClass}>About Us</NavLink></li>
      <li><NavLink to="/trips" className={navLinkClass}>Trips</NavLink></li>
      {user && (
        <li>
          <NavLink
            to={
              role === "admin"
                ? "/dashboard/profile"
                : role === "tourGuide"
                ? "/dashboard/profile"
                : "/dashboard/profile"
            }
            className={navLinkClass}
          >
            Dashboard
          </NavLink>
        </li>
      )}
    </>
  );

  const handleLogout = async () => {
    try {
      setLoading(true);
      await logout();
    } catch (error) {
      console.error("Logout failed:", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-base-100 shadow-md">
      <div className="navbar w-11/12 mx-auto">
        {/* Start: Logo & Mobile Menu */}
        <div className="navbar-start">
          <div className="dropdown">
            <button tabIndex={0} className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
            >
              {navItems}
            </ul>
          </div>

          <NavLink to="/" className="btn btn-ghost text-xl font-bold">
            <img src="/logo.png" alt="Wander BD" className="w-8 h-8 mr-2" />
            Wander BD
          </NavLink>
        </div>

        {/* Center: Desktop Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-2">
            {navItems}
          </ul>
        </div>

        {/* End: Login or Logout */}
        <div className="navbar-end">
          {user ? (
            <button
              onClick={handleLogout}
              className="btn btn-outline btn-sm md:btn-md"
              disabled={loading}
            >
              {loading ? "Logging out..." : "Logout"}
            </button>
          ) : (
            <NavLink to="/login">
              <button className="btn btn-primary btn-sm md:btn-md">
                Login
              </button>
            </NavLink>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
