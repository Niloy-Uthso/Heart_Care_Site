import React, { useContext, useEffect, useState } from "react";
 import { FaUsers, FaChartBar, FaCog, FaSignOutAlt, FaUserMd, FaUserPlus, FaTimes } from "react-icons/fa";
import axios from "axios";
import useAxiosSecure from "../api/axiosInstance";
import { AuthContext } from "../context/AuthContext";

const AdminDashboard = () => {
  const { user, singOutUser } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [users, setUsers] = useState([]);
  const [showDoctorForm, setShowDoctorForm] = useState(false);
  const axiosSecure = useAxiosSecure();
  const [doctorData, setDoctorData] = useState({
    name: "",
    age: "",
    gender: "",
    specialty: "",
    degree: "",
    experience: "",
    chamber: "",
    available: "",
    img: "",
    badge: "",
    email: "",
  });

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: <FaChartBar /> },
    { id: "users", label: "Users", icon: <FaUsers /> },
    { id: "settings", label: "Settings", icon: <FaCog /> },
  ];

  // Fetch users from backend
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    axiosSecure
      .get("/api/admin/users")
      .then((res) => {
        if (res.data.success) setUsers(res.data.users);
      })
      .catch((err) => console.log(err));
  };

  const handleLogout = () => singOutUser();

  const handleDoctorFormChange = (e) => {
    setDoctorData({ ...doctorData, [e.target.name]: e.target.value });
  };

  const handleDoctorFormSubmit = (e) => {
    e.preventDefault();
    axiosSecure
      .post("/api/admin/doctor", doctorData)
      .then((res) => {
        if (res.data.success) {
          fetchUsers(); // Refresh the users list
          setShowDoctorForm(false);
          setDoctorData({
            name: "",
            age: "",
            gender: "",
            specialty: "",
            degree: "",
            experience: "",
            chamber: "",
            available: "",
            img: "",
            badge: "",
            email: "",
          });
        }
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 min-h-screen bg-gradient-to-b from-blue-600 to-blue-800 text-white shadow-lg flex flex-col">
        <div className="p-6">
          <div className="flex items-center space-x-3">
            <FaUserMd className="text-2xl" />
            <h1 className="text-xl font-bold">HeartCare Admin</h1>
          </div>
        </div>
        <nav className="mt-6 flex-grow">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setShowDoctorForm(false); // Close form when changing tabs
              }}
              className={`w-full flex items-center px-6 py-3 text-left hover:bg-blue-700 transition-colors ${
                activeTab === item.id ? "bg-blue-700 border-r-4 border-white" : ""
              }`}
            >
              <span className="mr-3">{item.icon}</span>
              {item.label}
            </button>
          ))}
          {/* Create Doctor Button */}
          <button
            onClick={() => {
              setShowDoctorForm(true);
              // Keep current tab active, just show the form
            }}
            className="w-full flex items-center px-6 py-3 text-left mt-2 hover:bg-blue-700 transition-colors"
          >
            <FaUserPlus className="mr-3" /> Create Doctor
          </button>
        </nav>
        <div className="p-6">
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
          >
            <FaSignOutAlt className="mr-2" />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            {activeTab === "dashboard" && "Dashboard Overview"}
            {activeTab === "users" && "User Management"}
            {activeTab === "settings" && "System Settings"}
          </h2>

          {activeTab === "dashboard" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                <h3 className="text-lg font-semibold text-gray-700">Total Users</h3>
                <p className="text-3xl font-bold text-blue-600">{users.length}</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
                <h3 className="text-lg font-semibold text-gray-700">Active Users</h3>
                <p className="text-3xl font-bold text-green-600">
                  {users.filter((u) => u.status === "active").length}
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
                <h3 className="text-lg font-semibold text-gray-700">Doctors</h3>
                <p className="text-3xl font-bold text-purple-600">
                  {users.filter((u) => u.role === "doctor").length}
                </p>
              </div>
            </div>
          )}

          {activeTab === "users" && (
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6 border-b">
                <h3 className="text-xl font-semibold text-gray-800">All Registered Users</h3>
                <p className="text-gray-600 mt-1">
                  Manage user accounts and view registration details
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Role
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {users.map((u) => (
                      <tr key={u._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-gray-900">{u.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-500">{u.email}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              u.role === "admin"
                                ? "bg-purple-100 text-purple-800"
                                : u.role === "doctor"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-green-100 text-green-800"
                            }`}
                          >
                            {u.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              u.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                            }`}
                          >
                            {u.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">System Settings</h3>
              <p className="text-gray-600">Settings panel coming soon...</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal for Create Doctor Form */}
      {showDoctorForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
              <h3 className="text-xl font-semibold text-gray-800">Add New Doctor</h3>
              <button
                onClick={() => setShowDoctorForm(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <FaTimes className="text-xl" />
              </button>
            </div>
            
            <form onSubmit={handleDoctorFormSubmit} className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.keys(doctorData).map((field) => (
                  <div key={field}>
                    <label className="block text-gray-700 mb-1 capitalize">
                      {field.replace(/([A-Z])/g, ' $1').trim()}
                    </label>
                    <input
                      type={field === "email" ? "email" : "text"}
                      name={field}
                      value={doctorData[field]}
                      onChange={handleDoctorFormChange}
                      className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                      placeholder={`Enter ${field.replace(/([A-Z])/g, ' $1').trim()}`}
                    />
                  </div>
                ))}
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowDoctorForm(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Create Doctor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;