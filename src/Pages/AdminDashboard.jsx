import React, { useContext, useEffect, useState } from 'react';
import { authContext } from '../Components/AuthProvider';
import { FaUsers, FaChartBar, FaCog, FaSignOutAlt, FaUserMd } from 'react-icons/fa';

const AdminDashboard = () => {
    const { user, singOutUser } = useContext(authContext);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [users, setUsers] = useState([
        // Mock user data - In production, fetch from backend
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Patient', lastLogin: '2024-03-25', status: 'Active' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Doctor', lastLogin: '2024-03-24', status: 'Active' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Patient', lastLogin: '2024-03-23', status: 'Inactive' },
        { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Admin', lastLogin: '2024-03-25', status: 'Active' },
    ]);

    const handleLogout = () => {
        singOutUser();
    };

    const sidebarItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <FaChartBar /> },
        { id: 'users', label: 'Users', icon: <FaUsers /> },
        { id: 'settings', label: 'Settings', icon: <FaCog /> },
    ];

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
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center px-6 py-3 text-left hover:bg-blue-700 transition-colors ${
                                activeTab === item.id ? 'bg-blue-700 border-r-4 border-white' : ''
                            }`}
                        >
                            <span className="mr-3">{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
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
                        {activeTab === 'dashboard' && 'Dashboard Overview'}
                        {activeTab === 'users' && 'User Management'}
                        {activeTab === 'settings' && 'System Settings'}
                    </h2>

                    {activeTab === 'dashboard' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                                <h3 className="text-lg font-semibold text-gray-700">Total Users</h3>
                                <p className="text-3xl font-bold text-blue-600">{users.length}</p>
                            </div>
                            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
                                <h3 className="text-lg font-semibold text-gray-700">Active Users</h3>
                                <p className="text-3xl font-bold text-green-600">
                                    {users.filter(u => u.status === 'Active').length}
                                </p>
                            </div>
                            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
                                <h3 className="text-lg font-semibold text-gray-700">Doctors</h3>
                                <p className="text-3xl font-bold text-purple-600">
                                    {users.filter(u => u.role === 'Doctor').length}
                                </p>
                            </div>
                        </div>
                    )}

                    {activeTab === 'users' && (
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
                                                Last Login
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Status
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {users.map((user) => (
                                            <tr key={user.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm text-gray-500">{user.email}</div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                        user.role === 'Admin' ? 'bg-purple-100 text-purple-800' :
                                                        user.role === 'Doctor' ? 'bg-blue-100 text-blue-800' :
                                                        'bg-green-100 text-green-800'
                                                    }`}>
                                                        {user.role}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {user.lastLogin}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                        user.status === 'Active' ? 'bg-green-100 text-green-800' :
                                                        'bg-red-100 text-red-800'
                                                    }`}>
                                                        {user.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="p-6 bg-gray-50 border-t">
                                <p className="text-sm text-gray-600">
                                    <strong>Note:</strong> In production, user data should be fetched from a secure backend API using Firebase Admin SDK or similar. This is mock data for demonstration.
                                </p>
                            </div>
                        </div>
                    )}

                    {activeTab === 'settings' && (
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">System Settings</h3>
                            <p className="text-gray-600">Settings panel coming soon...</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;