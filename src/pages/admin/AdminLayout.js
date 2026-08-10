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
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const fetchAdmin = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${API_URL}/api/admin/me`, {
          method: "GET",
          headers: {
            "x-auth-token": token,
          },
        });

        if (!response.ok) {
          localStorage.removeItem("token");
          navigate("/admin/login");
          return;
        }

        const data = await response.json();

        console.log("Admin data:", data);

        setAdmin(data);
      } catch (error) {
        console.error("Failed to fetch admin:", error);

        localStorage.removeItem("token");
        navigate("/admin/login");
      } finally {
        setLoading(false);
      }
    };

    fetchAdmin();
  }, [token, navigate]);

  // No token
  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  // Wait until admin data is loaded
  if (loading) {
    return <div className="admin-loading">Loading...</div>;
  }

  // If admin data could not be loaded
  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/admin/login");
  };

  const isActive = (path) => {
    return pathname === path
      ? "admin-link active"
      : "admin-link";
  };

  const isAdmin = admin.role === "admin";

  return (
    <div className="admin-container">

      {/* Sidebar */}
      <aside className="admin-sidebar">

        <h1 className="admin-logo">
          {admin.role}
        </h1>

        <nav className="admin-nav">

          {/* Dashboard */}
          <Link
            to="/admin"
            className={isActive("/admin")}
          >
            Dashboard
          </Link>

          {/* Admin Only */}
          {isAdmin && (
            <Link
              to="/admin/products"
              className={isActive("/admin/products")}
            >
              Products
            </Link>
          )}

          {/* Common */}
          <Link
            to="/admin/inventory"
            className={isActive("/admin/inventory")}
          >
            Inventory
          </Link>

          <Link
            to="/admin/inventory-history"
            className={isActive("/admin/inventory-history")}
          >
            Inventory History
          </Link>

          <Link
            to="/admin/orders"
            className={isActive("/admin/orders")}
          >
            Orders
          </Link>

          <Link
            to="/admin/packing"
            className={isActive("/admin/packing")}
          >
            Packing
          </Link>

          <Link
            to="/admin/sales"
            className={isActive("/admin/sales")}
          >
            Sales
          </Link>

          <Link
            to="/admin/customer-sales"
            className={isActive("/admin/customer-sales")}
          >
            Customer Sales
          </Link>

          <Link
            to="/admin/return"
            className={isActive("/admin/return")}
          >
            Returned Sales
          </Link>

          {/* Admin Only */}
          {isAdmin && (
            <Link
              to="/admin/users"
              className={isActive("/admin/users")}
            >
              Users
            </Link>
          )}

          {/* Admin Only */}
          {isAdmin && (
            <Link
              to="/admin/reports"
              className={isActive("/admin/reports")}
            >
              Reports
            </Link>
          )}

          {/* Common */}
          <Link
            to="/admin/settings"
            className={isActive("/admin/settings")}
          >
            Settings
          </Link>

          {/* Logout */}
          <button
            type="button"
            className="logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>

        </nav>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <Outlet />
      </main>

    </div>
  );
}