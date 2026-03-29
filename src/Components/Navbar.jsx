import React, { useContext, useEffect, useState } from "react";
import { AiOutlineMenu } from "react-icons/ai";
import { Link, NavLink } from "react-router-dom";
import { authContext } from "./AuthProvider";
import logo from "../assets/logo/NavLogo.gif";
import axios from "axios";
import useAxiosSecure from "../api/axiosInstance";

const Navbar = () => {
  const { user, singOutUser } = useContext(authContext);
  const [role, setRole] = useState(null);
  const axiosSecure=useAxiosSecure()
  // Fetch user role from backend
  useEffect(() => {
    if (user?.email) {
      axiosSecure
        .get(`/users/${user.email}`) // replace with your backend URL
        .then((res) => {
          if (res.data.success) setRole(res.data.user.role);
        })
        .catch((err) => console.log(err));
    }
  }, [user]);

  const handleSingOut = () => {
    singOutUser()
      .then(() => {})
      .catch((error) => {});
  };

  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="doctors">Doctors List</NavLink>
      </li>
      <li>
        <NavLink to="diagnosis">Diagnosis</NavLink>
      </li>
      <li>
        <NavLink to="report">My Report</NavLink>
      </li>
      <li>
        <NavLink to="about">About</NavLink>
      </li>
      {role === "doctor" && (
        <li>
          <NavLink to="patientreq">Patient Requests</NavLink>
        </li>
      )}
    </>
  );

  return (
    <div className="navbar sticky top-0 z-50 bg-linear-to-b from-blue-800 via-blue-700 to-blue-800 shadow-xl border-b border-blue-600">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <AiOutlineMenu className="h-6 w-6 text-white" />
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-white rounded-box text-black z-1 mt-3 w-56 p-2 shadow-lg"
          >
            {links}
          </ul>
        </div>

        <div className="flex items-center gap-3">
          <img
            className="w-14 h-14 rounded-full border-2 border-white shadow-lg"
            src={logo}
            alt="Logo"
          />
          <div>
            <h3 className="text-white text-lg font-bold tracking-tight">
              Heart Care
            </h3>
            <p className="text-blue-200 text-xs">Cardio Diagnosis & Appointment</p>
          </div>
        </div>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 text-white">{links}</ul>
      </div>

      <div className="navbar-end">
        {user ? (
          <div className="flex items-center gap-3">
            <img
              src={
                user?.photoURL ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  user?.displayName || "User"
                )}&background=0891b2&color=fff&size=40`
              }
              alt="User Avatar"
              className="w-10 h-10 rounded-full object-cover border-2 border-white hover:scale-105 transition-transform duration-200"
              title={user?.displayName || "User"}
              referrerPolicy="no-referrer"
            />
            <button
              onClick={handleSingOut}
              className="px-4 py-2 rounded-lg bg-white text-[#1E2A47] hover:bg-[#1E2A47] hover:text-white transition-colors duration-200 shadow-md"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link to="login">
              <button className="px-4 py-2 rounded-lg bg-white text-[#1E2A47] hover:bg-[#1E2A47] hover:text-white transition-colors duration-200 shadow-md">
                Login
              </button>
            </Link>
            <Link to="register">
              <button className="px-4 py-2 rounded-lg bg-white text-[#1E2A47] hover:bg-[#1E2A47] hover:text-white transition-colors duration-200 shadow-md">
                Register
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;