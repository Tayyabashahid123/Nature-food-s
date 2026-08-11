import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/admin/orders.css";
import API_URL from "../../config";

export default function OrdersList() {
  const [orders, setOrders] = useState([]);
  const [admin, setAdmin] = useState(null);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ordersRes, adminRes] = await Promise.all([
          fetch(`${API_URL}/api/orders`, {
            headers: { "x-auth-token": token },
          }),
          fetch(`${API_URL}/api/admin/me`, {
            headers: { "x-auth-token": token },
          }),
        ]);

        const ordersData = await ordersRes.json();
        const adminData = await adminRes.json();

        setOrders(ordersData);
        setAdmin(adminData);
      } catch (err) {
        console.error(err);
      }
    };

    if (token) {
      fetchData();
    }
  }, [token]);

  // Restore the previous scroll position
    useEffect(() => {
      if (orders.length === 0) return;

      const savedPosition = sessionStorage.getItem(
        "ordersScrollPosition"
      );

      if (!savedPosition) return;

      const timer = setTimeout(() => {
        const adminMain = document.querySelector(".admin-main");

        if (adminMain) {
          adminMain.scrollTo({
            top: Number(savedPosition),
            behavior: "auto",
          });
        }

        sessionStorage.removeItem("ordersScrollPosition");
      }, 200);

      return () => clearTimeout(timer);
    }, [orders]);

  const openOrder = (orderId) => {
    const adminMain = document.querySelector(".admin-main");

    if (adminMain) {
      sessionStorage.setItem(
        "ordersScrollPosition",
        adminMain.scrollTop.toString()
      );
    }

    navigate(`/admin/orders/${orderId}`);
  };

  const createOrder = () => {
    // Creating a new order should start from the top
    sessionStorage.removeItem("ordersScrollPosition");

    navigate("/admin/orders/new");
  };

  return (
    <div className="orders-page">

      {/* HEADER */}
      <div className="orders-header">
        <div>
          <h1>Orders</h1>
          <p>Manage all customer orders</p>
        </div>

        <button
          className="create-btn"
          onClick={createOrder}
        >
          + Create Order
        </button>
      </div>

      {/* TABLE */}
      <div className="table-card">
        <table className="orders-table">

          <thead>
            <tr>
              <th>Date</th>
              <th>Customer</th>

              {admin?.role === "admin" && (
                <th>Profit</th>
              )}

              <th>Discount</th>
              <th>Total</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {orders
              .filter(
                (order) =>
                  order.status !== "completed" &&
                  order.status !== "returned"
              )
              .map((order) => (
                <tr key={order._id}>

                  <td>
                    {new Date(
                      order.createdAt
                    ).toLocaleDateString()}
                  </td>

                  <td>
                    <div className="customer-name">
                      {order.customerName || "Walk-in"}
                    </div>
                  </td>

                  {admin?.role === "admin" && (
                    <td
                      className={
                        order.profitAmount < 0
                          ? "loss"
                          : "profit"
                      }
                    >
                      Rs {order.profitAmount?.toFixed(2)}{" "}
                      <small>
                        ({order.profitPercentage}%)
                      </small>
                    </td>
                  )}

                  <td>
                    Rs {order.discountAmount?.toFixed(2)}{" "}
                    <small>
                      ({order.discountType === "item"
                        ? "per item"
                        : `${order.discount || 0}%`})
                    </small>
                  </td>

                  <td className="bold">
                    Rs {order.totalAmount?.toFixed(2)}
                  </td>

                  <td>
                    <span
                      className={`status ${order.status}`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="view-btn"
                      onClick={() =>openOrder(order._id)}
                    >
                      View
                    </button>
                  </td>

                </tr>
              ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}