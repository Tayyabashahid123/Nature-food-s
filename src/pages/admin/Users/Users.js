import { useEffect, useState } from "react";
import API_URL from "../../../config";
import { Link } from "react-router-dom";
import "../../../styles/admin/Users/Users.css"

export default function Users() {
  const [users, setUsers] = useState([]);
  const token = localStorage.getItem("token");


  const getUsers = async () => {
  try {
    const response = await fetch(`${API_URL}/api/admin/users`, {
      headers: {
        "x-auth-token": token,
      },
    });

    const data = await response.json();
    console.log(data); // Check what the API returns
    setUsers(data);
  } catch (err) {
    console.error(err);
  }};

  useEffect(() => {
    getUsers();
  }, []);

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    await fetch(`${API_URL}/api/admin/users/${id}`, {
      method: "DELETE",
      headers: {
        "x-auth-token": token,
      },
    });

    getUsers();
  };

  return (
    <div className="users-container">

        <div className="users-card">

            <div className="users-header">

                <h2 className="users-title">Users</h2>

                <Link to="/admin/users/new" className="add-user-btn">
                    + Add User
                </Link>

            </div>

            <table className="users-table">

                <thead>
                    <tr>
                        <th>User</th>
                        <th>Role</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {users.length === 0 ? (

                        <tr>
                            <td colSpan="3" className="empty">
                                No Users Found
                            </td>
                        </tr>

                    ) : (

                        users.map((user) => (

                            <tr key={user._id}>

                                <td>

                                    <div className="email-cell">

                                        <div className="avatar">
                                            {user.email.charAt(0).toUpperCase()}
                                        </div>

                                        <div>
                                            <strong>{user.email}</strong>
                                        </div>

                                    </div>

                                </td>

                                <td>

                                    <span className={`role ${user.role}`}>
                                        {user.role === "admin" ? "👑 Admin" : "🛒 Salesman"}
                                    </span>

                                </td>

                                <td>

                                    <div className="action">

                                        <Link
                                            to={`/admin/users/edit/${user._id}`}
                                            className="edit-btn"
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            className="delete-user-btn"
                                            onClick={() => deleteUser(user._id)}
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>

    </div>
  )}