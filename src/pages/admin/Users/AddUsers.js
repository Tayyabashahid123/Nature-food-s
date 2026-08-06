import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../../../config";
import "../../../styles/admin/Users/AddUser.css"
import BackButton from "../../../components/BackButton";

export default function AddUser() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("salesman");
  const [loading, setLoading] = useState(false);

  const saveUser = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/admin/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-auth-token": token,
        },
        body: JSON.stringify({
          email,
          password,
          role,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      alert("User added successfully!");

      navigate("/admin/users");

    } catch (error) {
      console.log(error);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-user-page">

      <div className="add-user-card">
        <BackButton />

        <div className="card-header">
          <h2>Add User</h2>
          <p>Create a new Admin or Salesman account.</p>
        </div>

        <form onSubmit={saveUser}>

          <div className="input-group">

            <label>Email</label>

            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

          </div>

          <div className="input-group">

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

          </div>

          <div className="input-group">

            <label>Role</label>

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="salesman">Salesman</option>
              <option value="admin">Admin</option>
            </select>

          </div>

          <div className="button-group">

            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate("/users")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-btn"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save User"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}