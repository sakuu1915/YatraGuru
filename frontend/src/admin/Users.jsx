import { useEffect, useState } from "react";
import axios from "axios";
import {
  FaUsers,
  FaUserShield,
  FaEnvelope,
  FaSearch,
} from "react-icons/fa";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ FETCH REAL USERS
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/auth/users`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUsers(res.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ SEARCH FILTER
  const filteredUsers = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      {/* TOP CARDS */}
      <div className="grid md:grid-cols-3 gap-5">

        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-5 rounded-2xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Total Users</p>
              <h2 className="text-3xl font-bold mt-2">
                {users.length}
              </h2>
            </div>

            <FaUsers className="text-4xl opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-5 rounded-2xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Admins</p>
              <h2 className="text-3xl font-bold mt-2">
                {
                  users.filter((u) => u.role === "admin")
                    .length
                }
              </h2>
            </div>

            <FaUserShield className="text-4xl opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white p-5 rounded-2xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Active Users</p>
              <h2 className="text-3xl font-bold mt-2">
                {users.length}
              </h2>
            </div>

            <FaEnvelope className="text-4xl opacity-80" />
          </div>
        </div>

      </div>

      {/* USERS TABLE */}
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border">

        {/* HEADER */}
        <div className="p-6 border-b flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              👥 Registered Users
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Manage all platform users
            </p>
          </div>

          {/* SEARCH */}
          <div className="relative">
            <FaSearch className="absolute left-3 top-3 text-gray-400" />

            <input
              type="text"
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">

          <table className="w-full text-sm">

            <thead className="bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-700">
              <tr>
                <th className="p-5 text-left">User</th>
                <th className="p-5 text-left">Email</th>
                <th className="p-5 text-left">Role</th>
                <th className="p-5 text-left">Joined</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (
                <tr>
                  <td
                    colSpan="4"
                    className="text-center p-10 text-gray-500"
                  >
                    Loading users...
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td
                    colSpan="4"
                    className="text-center p-10 text-gray-500"
                  >
                    No users found
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u, i) => (
                  <tr
                    key={u._id || i}
                    className="border-b hover:bg-blue-50 transition-all duration-300"
                  >
                    {/* USER */}
                    <td className="p-5">
                      <div className="flex items-center gap-3">

                        <div className="w-11 h-11 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold shadow">
                          {u.name?.charAt(0)?.toUpperCase()}
                        </div>

                        <div>
                          <p className="font-semibold text-gray-800">
                            {u.name}
                          </p>

                          <p className="text-xs text-gray-500">
                            ID: {u._id?.slice(0, 8)}...
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* EMAIL */}
                    <td className="p-5 text-gray-600">
                      {u.email}
                    </td>

                    {/* ROLE */}
                    <td className="p-5">
                      <span
                        className={`px-4 py-1 rounded-full text-xs font-semibold ${
                          u.role === "admin"
                            ? "bg-green-100 text-green-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>

                    {/* DATE */}
                    <td className="p-5 text-gray-500">
                      {u.createdAt
                        ? new Date(
                            u.createdAt
                          ).toLocaleDateString()
                        : "N/A"}
                    </td>
                  </tr>
                ))
              )}

            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}