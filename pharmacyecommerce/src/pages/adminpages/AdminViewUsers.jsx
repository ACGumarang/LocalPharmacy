import React, { useEffect, useState } from "react";
import "../../assets/adminstyle/latestorders.css";

const AdminViewUsers = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const SHEETDB_URL = "https://sheetdb.io/api/v1/61vy4gfmjolzn?sheet=Users";

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const resp = await fetch(SHEETDB_URL);
      const data = await resp.json();
      setUsers(data);
      setFilteredUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

 const handleDeleteUser = async (username) => {
  if (!window.confirm("Are you sure you want to delete this user?")) return;

  try {
    // check if user exists first
    const response = await fetch(
      `https://sheetdb.io/api/v1/61vy4gfmjolzn/search?username=${username}`
    );
    const data = await response.json();

    if (data.length === 0) {
      alert("User not found in the database.");
      return;
    }

    // delete user from sheet
    await fetch(`https://sheetdb.io/api/v1/61vy4gfmjolzn/username/${username}`, {
      method: "DELETE",
    });

    alert(" User deleted successfully!");
    fetchUsers(); // refresh table after deletion
  } catch (error) {
    console.error("Error deleting user:", error);
    alert(" Failed to delete user. Please try again.");
  }
};


  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);

    const filtered = users.filter(
      (u) =>
        u.firstname?.toLowerCase().includes(term) ||
        u.lastname?.toLowerCase().includes(term) ||
        u.username?.toLowerCase().includes(term) ||
        u.phone?.toLowerCase().includes(term) ||
        u.status?.toLowerCase().includes(term)
    );

    setFilteredUsers(filtered);
  };

  return (
    <div className="latest-orders">
      <div id="sidebar-overlay" className="overlay w-100 vh-100 position-fixed d-none"></div>

      <div className="col-md-9 col-lg-10 ms-md-auto px-0">
        <div className="orders-header">
          <h2>Registered Users</h2>
          <p>View and manage all registered pharmacy users.</p>
        </div>

        {/* Search Bar */}
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search by name, email, or status..."
            value={searchTerm}
            onChange={handleSearch}
            style={{
              padding: "10px",
              borderRadius: "10px",
              border: "1px solid #f5d6d2",
              outline: "none",
              width: "100%",
              maxWidth: "400px",
              marginBottom: "20px",
              fontFamily: "Arimo, sans-serif",
            }}
          />
        </div>

        {loading ? (
          <p className="no-orders">Loading users...</p>
        ) : filteredUsers.length === 0 ? (
          <p className="no-orders">No users found.</p>
        ) : (
          <div className="orders-table-wrapper">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Full Name</th>
                  <th>Username (Email)</th>
                  <th>Phone</th>
                  <th>Address</th>
                  <th>DOB</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u, index) => (
                  <tr key={index}>
                    <td>
                      <div className="user-info">
                        <span className="user-name">
                          {u.firstname} {u.lastname}
                        </span>
                      </div>
                    </td>
                    <td>{u.username}</td>
                    <td>{u.phone}</td>
                    <td>{u.address}</td>
                    <td>{u.dob}</td>
                    <td>
                      <button
                        className="complete-btn"
                        onClick={() => handleDeleteUser(u.username)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminViewUsers;
