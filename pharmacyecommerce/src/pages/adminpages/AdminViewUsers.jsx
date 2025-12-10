import React, { useEffect, useState } from "react";
import "../../assets/adminstyle/latestorders.css";

const AdminViewUsers = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

const fetchUsers = async (search = "") => {
  setLoading(true);
  setError("");
  try {
    console.log("Fetching users...");
    

    const baseUrl = "http://localhost/LocalPharmacy/backend/api/admin_getusers.php";
    const url = search ? `${baseUrl}?search=${encodeURIComponent(search)}` : baseUrl;
    
    console.log("Fetching from:", url);
    
    const response = await fetch(url);
    console.log("Response status:", response.status);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log("Response data:", data);
    
    if (data.success) {
      setUsers(data.users || []);
      setFilteredUsers(data.users || []);
    } else {
      setError(data.message || "Failed to load users");
      setUsers([]);
      setFilteredUsers([]);
    }
  } catch (error) {
    console.error("Fetch error details:", error);
    setError(`Cannot connect to server: ${error.message}. Please check the URL.`);
    setUsers([]);
    setFilteredUsers([]);
  } finally {
    setLoading(false);
  }
};

 const handleDeleteUser = async (username, role) => {
  if (role === 'admin') {
    alert("Cannot delete admin users.");
    return;
  }
  
  if (!window.confirm(`Are you sure you want to delete user: ${username}?`)) return;

  try {
    const response = await fetch("http://localhost/LocalPharmacy/backend/api/admin_deleteusers.php", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username })
    });

    const data = await response.json();
    
    if (data.success) {
      alert(data.message);
      fetchUsers(searchTerm);
    } else {
      alert(`Error: ${data.message}`);
    }
  } catch (error) {
    console.error("Delete error:", error);
    alert("Failed to delete user. Please try again.");
  }
};
  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    
    // Client-side filtering
    const filtered = users.filter(
      (u) =>
        (u.firstname?.toLowerCase() || '').includes(term.toLowerCase()) ||
        (u.lastname?.toLowerCase() || '').includes(term.toLowerCase()) ||
        (u.username?.toLowerCase() || '').includes(term.toLowerCase()) ||
        (u.email?.toLowerCase() || '').includes(term.toLowerCase()) ||
        (u.phone?.toLowerCase() || '').includes(term.toLowerCase()) ||
        (u.role?.toLowerCase() || '').includes(term.toLowerCase())
    );
    setFilteredUsers(filtered);
  };

  // Rest of your JSX remains the same...
  return (
    <div className="latest-orders">
      <div className="col-md-9 col-lg-10 ms-md-auto px-0">
        <div className="orders-header">
          <h2>Registered Users</h2>
          <p>View and manage all registered pharmacy users.</p>
          
          {error && (
            <div className="alert alert-danger alert-dismissible fade show" role="alert">
              {error}
              <button type="button" className="btn-close" onClick={() => setError("")}></button>
            </div>
          )}
        </div>

        {/* Search Bar */}
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search by name, username, email, phone, or role..."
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
            }}
          />
        </div>

        {loading ? (
          <div className="text-center p-4">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-2">Loading users...</p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="no-orders p-4 text-center">
            <p className="mb-3">
              {searchTerm ? "No users match your search." : "No users found in the database."}
            </p>
            {searchTerm && (
              <button 
                className="btn btn-outline-primary btn-sm"
                onClick={() => {
                  setSearchTerm("");
                  fetchUsers();
                }}
              >
                Clear Search
              </button>
            )}
          </div>
        ) : (
          <div className="orders-table-wrapper">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Full Name</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Address</th>
                  <th>DOB</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u) => (
                  <tr key={u.id}>
                    <td>{u.id}</td>
                    <td>{u.firstname} {u.lastname}</td>
                    <td>{u.username}</td>
                    <td>{u.email}</td>
                    <td>{u.phone}</td>
                    <td>{u.address}</td>
                    <td>{u.dob}</td>
                    <td>
                      <span className={`badge ${u.role === 'admin' ? 'bg-danger' : 'bg-primary'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteUser(u.username, u.role)}
                        disabled={u.role === 'admin'}
                        title={u.role === 'admin' ? 'Cannot delete admin users' : 'Delete user'}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-3 text-muted small">
              Showing {filteredUsers.length} of {users.length} users
              {searchTerm && " (filtered)"}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminViewUsers;