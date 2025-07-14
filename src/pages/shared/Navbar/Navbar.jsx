import { NavLink } from "react-router-dom";

const Navbar = () => {
  const navLinkClass = ({ isActive }) =>
    isActive ? "text-primary font-semibold" : "hover:text-primary";

  const navItems = (
    <>
      <li><NavLink to="/" className={navLinkClass}>Home</NavLink></li>
      <li><NavLink to="/community" className={navLinkClass}>Community</NavLink></li>
      <li><NavLink to="/about" className={navLinkClass}>About Us</NavLink></li>
      <li><NavLink to="/trips" className={navLinkClass}>Trips</NavLink></li>
    </>
  );

  return (
    <div className="bg-base-100 shadow-md">
        <div className="navbar w-11/12 mx-auto">
      {/* Left: Logo and Mobile Menu */}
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
          >
            {navItems}
            <li>
              <NavLink to="/login">
                <button className="btn btn-sm btn-primary w-full">Login / Register</button>
              </NavLink>
            </li>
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

      {/* Right: Login Button (Desktop) */}
      <div className="navbar-end hidden lg:flex">
        <NavLink to="/login">
          <button className="btn btn-primary">Login</button>
        </NavLink>
      </div>
    </div>
    </div>
  );
};

export default Navbar;
