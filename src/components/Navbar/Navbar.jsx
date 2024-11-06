/* eslint-disable react/prop-types */
import './Navbar.css'
import { CiShoppingCart, CiHeart  } from "react-icons/ci";
import { Link, NavLink, useLocation } from "react-router-dom";
const Navbar = ({countCard, countCard2}) => {
  const location = useLocation()
  const navbarClass =
       location.pathname === '/'
      ? 'bg-[#9538E2] text-white'
      : 'text-[#9538E2]';

  return (
    <div className={`navbar w-11/12 mx-auto rounded-t-xl ${navbarClass}`}>
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            <NavLink
              to="/"
              className="text-lg font-semibold mr-5 px-4 py-2"
            >
              Home
            </NavLink>
            <NavLink
              to="/statistics"
              className="text-lg font-semibold mr-5 px-4 py-2"
            >
              Statistics
            </NavLink>
            <NavLink
              to="/dashboard"
              className="text-lg font-semibold mr-5 px-4 py-2"
            >
              Dashboard
            </NavLink>
            <NavLink
            to="/contact"
            className="text-lg font-semibold mr-5 px-4 py-2"
          >
            Contact Us
          </NavLink>
          </ul>
        </div>
        <Link to='/' className="text-xl font-bold">Gadget Heaven</Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <NavLink
            to="/"
            className="text-lg font-semibold mr-5 px-4 py-2"
          >
            Home
          </NavLink>
          <NavLink
            to="/statistics"
            className="text-lg font-semibold mr-5 px-4 py-2"
          >
            Statistics
          </NavLink>
          <NavLink
            to="/dashboard"
            className="text-lg font-semibold mr-5 px-4 py-2"
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/contact"
            className="text-lg font-semibold mr-5 px-4 py-2"
          >
            Contact Us
          </NavLink>
        </ul>
      </div>
      <div className="navbar-end">
        <div className="flex ">
          <div className="border rounded-full w-10 h-10 flex justify-center items-center bg-white text-black">
          <CiShoppingCart size={20} />
          </div>
          <p className=' bg-white text-black w-6 h-6 flex justify-center items-center rounded-full'>{countCard.length}</p>
          <div className="border rounded-full w-10 h-10 flex justify-center items-center bg-white text-black">
          <CiHeart size={20} />
          </div>
          <p className=' bg-white text-black w-6 h-6 flex justify-center items-center rounded-full'>{countCard2.length}</p>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
