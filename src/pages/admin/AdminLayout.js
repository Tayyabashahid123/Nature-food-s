import { useState, useEffect } from "react";
import {
  Outlet,
  Link,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
import API_URL from "../../config";
import "../../styles/admin.css";

export default function AdminLayout() {
  const [admin, setAdmin] = useState(null);

  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    if (!token) return;

    const fetchAdmin = async () => {
      try {
        const response = await fetch(`${API_URL}/api/admin/me`, {
          headers: {
            "x-auth-token": token,
          },
        });

        const data = await response.json();
        setAdmin(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchAdmin();
  }, [token]);

  if (!token) {
    return <Navigate to="/admin/login" />;
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/admin/login");
  };

  const isActive = (path) =>
    pathname === path ? "admin-link active" : "admin-link";


  console.log(admin)
  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <h1 className="admin-logo">
          {admin ? `${admin.role}` : "Admin"}
        </h1>

        <nav className="admin-nav">
          <Link to="/admin" className={isActive("/admin")}>Dashboard</Link>
          {admin?.role == "admin" &&
          <Link to="/admin/products" className={isActive("/admin/products")}>Products</Link>}
          <Link to="/admin/inventory" className={isActive("/admin/inventory")}>Inventory</Link>
          <Link to="/admin/inventory-history" className={isActive("/admin/inventory-history")}>Inventory History</Link>
          <Link to="/admin/orders" className={isActive("/admin/orders")}>Orders</Link>
          <Link to="/admin/packing" className={isActive("/admin/packing")}>Packing</Link>
          <Link to="/admin/sales" className={isActive("/admin/sales")}>Sales</Link>
          <Link to="/admin/return" className={isActive("/admin/return")}>Returned Sales</Link>
          {/* {admin?.role == "admin" && */}
          <Link to="/admin/users" className={isActive("/admin/users")}>Users</Link>
          <Link to="/admin/reports" className={isActive("/admin/reports")} > Reports </Link>
          <Link to="/admin/settings" className={isActive("/admin/settings")}>Settings</Link>

          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </nav>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}