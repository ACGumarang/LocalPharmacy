import React, { useEffect, useState } from "react";
import "../../assets/adminstyle/latestorders.css";
import api from "../../api/axiosConfig";

const AdminViewUsers = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const { data } = await api.get("/admin/get_users.php");
      
      // Handle response - ensure it's an array
      const usersArray = Array.isArray(data) ? data : [];
      
      setUsers(usersArray);
      setFilteredUsers(usersArray);
      
    } catch (error) {
      console.error("Error fetching users:", error);
      setError("Failed to load users. Please try again.");
      setUsers([]);
      setFilteredUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId, username) => {
    if (!window.confirm(`Are you sure you want to delete user "${username}"?`)) return;

    setDeletingId(userId);
    
    try {
      const { data } = await api.delete(`/admin/delete_user.php?id=${userId}`);
      
      if (data.success) {
        alert("User deleted successfully!");
        // Remove user from state
        setUsers(prev => prev.filter(user => user.id !== userId));
        setFilteredUsers(prev => prev.filter(user => user.id !== userId));
      } else {
        alert(data.message || "Failed to delete user");
      }
    } catch (error) {
      console.error("Error deleting user:", error);
      alert(error.response?.data?.message || "Failed to delete user");
    } finally {
      setDeletingId(null);
    }
  };

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);

    if (!term.trim()) {
      setFilteredUsers(users);
      return;
    }

    const filtered = users.filter(user => 
      (user.firstname?.toLowerCase() || "").includes(term) ||
      (user.lastname?.toLowerCase() || "").includes(term) ||
      (user.username?.toLowerCase() || "").includes(term) ||
      (user.email?.toLowerCase() || "").includes(term) ||
      (user.phone?.toLowerCase() || "").includes(term) ||
      (user.address?.toLowerCase() || "").includes(term) ||
      (user.role?.toLowerCase() || "").includes(term)
    );

    setFilteredUsers(filtered);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-PH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    // REMOVE: <div className="latest-orders">
    // REMOVE: <div id="sidebar-overlay" className="overlay w-100 vh-100 position-fixed d-none"></div>
    // REMOVE: <div className="col-md-9 col-lg-10 ms-md-auto px-0">
    
    // Content starts directly here:
    <div className="latest-orders">
      <div className="orders-header">
        <h2>Registered Users</h2>
        <p>View and manage all registered pharmacy users.</p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="alert alert-danger d-flex align-items-center" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          <div>{error}</div>
          <button 
            className="btn btn-sm btn-outline-danger ms-3" 
            onClick={fetchUsers}
          >
            Retry
          </button>
        </div>
      )}

      {/* Search Bar */}
      <div className="mb-3 d-flex align-items-center">
        <div className="input-group" style={{ maxWidth: "400px" }}>
          <span className="input-group-text">
            <i className="bi bi-search"></i>
          </span>
          <input
            type="text"
            className="form-control"
            placeholder="Search users by name, email, phone, or role..."
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>
        <span className="ms-3 text-muted">
          {filteredUsers.length} of {users.length} users
        </span>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading users...</p>
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="no-orders text-center py-5">
          <i className="bi bi-people display-1 text-muted"></i>
          <p className="fs-5 mt-3">
            {searchTerm 
              ? `No users found matching "${searchTerm}"` 
              : "No users found in the system."
            }
          </p>
          {searchTerm && (
            <button 
              className="btn btn-outline-secondary mt-2"
              onClick={() => setSearchTerm("")}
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
                <th>Username/Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>DOB</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td><strong>#{user.id}</strong></td>
                  <td>
                    <div className="user-info">
                      <span className="user-name fw-bold">
                        {user.firstname} {user.lastname}
                      </span>
                      <small className="text-muted d-block">
                        Joined: {formatDate(user.created_at)}
                      </small>
                    </div>
                  </td>
                  <td>
                    <div>
                      <div><strong>{user.username || user.email}</strong></div>
                      <small className="text-muted">{user.email}</small>
                    </div>
                  </td>
                  <td>{user.phone || "N/A"}</td>
                  <td>
                    <div className="text-truncate" style={{ maxWidth: "200px" }} title={user.address}>
                      {user.address || "N/A"}
                    </div>
                  </td>
                  <td>{formatDate(user.dob)}</td>
                  <td>
                    <span className={`badge ${user.role === 'admin' ? 'bg-danger' : 'bg-primary'}`}>
                      {user.role || 'user'}
                    </span>
                  </td>
                  <td>
                    <div className="btn-group" role="group">
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => {/* Edit functionality */}}
                        title="Edit User"
                        disabled={deletingId === user.id}
                      >
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDeleteUser(user.id, user.username || user.email)}
                        title="Delete User"
                        disabled={deletingId === user.id}
                      >
                        {deletingId === user.id ? (
                          <span className="spinner-border spinner-border-sm" role="status"></span>
                        ) : (
                          <i className="bi bi-trash"></i>
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
    // REMOVE: </div> (closing div for col-md-9)
    // REMOVE: </div> (closing div for latest-orders - already removed)
  );
};

export default AdminViewUsers;