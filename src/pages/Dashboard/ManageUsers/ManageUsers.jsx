import { useState } from "react";
import Select from "react-select";
import { useQuery } from "@tanstack/react-query";
// import axios from "axios"; // Uncomment when backend is ready
import { FaSearch } from "react-icons/fa";

const roleOptions = [
  { value: "all", label: "All Roles" },
  { value: "tourist", label: "Tourist" },
  { value: "guide", label: "Tour Guide" },
  { value: "admin", label: "Admin" },
];

const ManageUsers = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState(roleOptions[0]);

  const { data: users = [], isLoading } = useQuery({
    queryKey: ["users", searchTerm, selectedRole.value],
    queryFn: async () => {
      // const res = await axios.get("/api/users", {
      //   params: {
      //     search: searchTerm,
      //     role: selectedRole.value !== "all" ? selectedRole.value : undefined,
      //   },
      // });
      // return res.data;

      // Placeholder mock data for frontend development
      const mockData = [
        { _id: 1, name: "Sohail Ahmed", email: "sohail@example.com", role: "tourist" },
        { _id: 2, name: "Rafiq Khan", email: "rafiq@example.com", role: "guide" },
        { _id: 3, name: "Admin User", email: "admin@example.com", role: "admin" },
      ];

      return mockData.filter((user) => {
        const matchesSearch =
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole =
          selectedRole.value === "all" || user.role === selectedRole.value;
        return matchesSearch && matchesRole;
      });
    },
  });

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Users</h2>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
        {/* Search */}
        <div className="flex items-center w-full md:w-1/2">
          <input
            type="text"
            placeholder="Search by name or email"
            className="input input-bordered w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <FaSearch className="-ml-8 text-gray-500" />
        </div>

        {/* Role Filter */}
        <div className="w-full md:w-1/2">
          <Select
            options={roleOptions}
            value={selectedRole}
            onChange={setSelectedRole}
            className="text-sm"
            styles={{
              control: (base) => ({
                ...base,
                borderColor: "#d1d5db",
              }),
            }}
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto shadow-md rounded-lg border">
        {isLoading ? (
          <p className="p-4">Loading users...</p>
        ) : (
          <table className="table w-full">
            <thead className="bg-gray-100">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th className="text-center">Role</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center p-4 text-gray-500">
                    No users found
                  </td>
                </tr>
              ) : (
                users.map((user, index) => (
                  <tr key={user._id}>
                    <td>{index + 1}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td className="text-center capitalize">{user.role}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ManageUsers;
