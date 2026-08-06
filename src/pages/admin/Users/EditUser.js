import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API_URL from "../../../config";
import "../../../styles/admin/Users/EditUser.css";
import BackButton from "../../../components/BackButton";

export default function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const [email, setEmail] = useState("");
  const [role, setRole] = useState("salesman");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const response = await fetch(`${API_URL}/api/admin/users/${id}`, {
        headers: {
          "x-auth-token": token,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        navigate("/admin/users");
        return;
      }

      setEmail(data.email);
      setRole(data.role);
    } catch (error) {
      console.log(error);
      alert("Failed to load user.");
    }
  };

  const updateUser = async (e) => {
    e.preventDefault();

    if (!email) {
      alert("Email is required.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/admin/users/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-auth-token": token,
        },
        body: JSON.stringify({
          email,
          role,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      alert("User updated successfully!");
      navigate("/admin/users");
    } catch (error) {
      console.log(error);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="edit-user-page">

      <div className="edit-user-card">

         <BackButton />

        <div className="edit-header">
          <h2>Edit User</h2>
          <p>Update user details and permissions.</p>
        </div>

        <form onSubmit={updateUser}>

          <div className="form-group">

            <label>Email Address</label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
            />

          </div>

          <div className="form-group">

            <label>Role</label>

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="salesman">Salesman</option>
              <option value="admin">Admin</option>
            </select>

          </div>

          <div className="button-area">

            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate("/admin/users")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="update-btn"
              disabled={loading}
            >
              {loading ? "Updating..." : "Update User"}
            </button>

          </div>

        </form>
      </div>

    </div>
  );
}