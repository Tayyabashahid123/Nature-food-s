import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/admin/CustomerSales.css";
import API_URL from "../../config";

export default function CustomerSales() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // ==========================
  // Fetch customer sales
  // ==========================

  useEffect(() => {
    const fetchCustomerSales = async () => {
      try {
        const res = await fetch(
          `${API_URL}/api/orders/customer-sales`,
          {
            headers: {
              "x-auth-token": token,
            },
          }
        );

        if (!res.ok) {
          throw new Error("Failed to fetch customer sales");
        }

        const data = await res.json();

        console.log("Customer sales response:", data);

        setCustomers(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Customer sales error:", err);
        setCustomers([]);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchCustomerSales();
    } else {
      setLoading(false);
    }
  }, [token]);

  // ==========================
  // Search customers
  // ==========================

  const filteredCustomers = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    if (!searchValue) {
      return customers;
    }

    return customers.filter((customer) =>
      (customer.customerName || "")
        .toLowerCase()
        .includes(searchValue)
    );
  }, [customers, search]);

  // ==========================
  // Open customer
  // ==========================

  const openCustomer = (customerName) => {
    navigate(
      `/admin/customer-sales/${encodeURIComponent(customerName)}`
    );
  };

  // ==========================
  // Format amount
  // ==========================

  const formatAmount = (amount) => {
    return `Rs ${Number(amount || 0).toLocaleString("en-PK", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  // ==========================
  // Render
  // ==========================

  return (
    <div className="customer-sales-container">

      {/* HEADER */}
      <div className="customer-sales-header">
        <div>
          <h2>Customer Sales</h2>

          <p>
            View sales and returns for each customer
          </p>
        </div>
      </div>

      {/* SEARCH */}
      <div className="customer-sales-controls">
        <input
          type="text"
          placeholder="🔍 Search customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {!loading && (
          <span className="customer-sales-count">
            {filteredCustomers.length}{" "}
            {filteredCustomers.length === 1
              ? "customer"
              : "customers"}
          </span>
        )}
      </div>

      {/* TABLE */}
      <div className="customer-sales-table-wrapper">

        <table className="customer-sales-table">

          <thead>
            <tr>
              <th>Customer</th>
              <th>Sales</th>
              <th>Returns</th>
              <th>Gross Sales</th>
              <th>Returned Amount</th>
              <th>Net Sales</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {/* LOADING */}
            {loading ? (
              <tr>
                <td
                  colSpan="7"
                  className="empty-row"
                >
                  Loading customer sales...
                </td>
              </tr>

            ) : filteredCustomers.length === 0 ? (

              /* EMPTY */
              <tr>
                <td
                  colSpan="7"
                  className="empty-row"
                >
                  {search
                    ? "No customers match your search."
                    : "No customer sales found."}
                </td>
              </tr>

            ) : (

              /* CUSTOMERS */
              filteredCustomers.map((customer) => (

                <tr
                  key={customer.customerName}
                  className="customer-sales-row"
                  onClick={() =>
                    openCustomer(customer.customerName)
                  }
                >

                  <td className="customer-name">
                    <div className="customer-name-wrapper">

                      <div className="customer-avatar">
                        {(customer.customerName || "?")
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <span>
                        {customer.customerName || "Unknown"}
                      </span>

                    </div>
                  </td>

                  <td>
                    <span className="sales-count">
                      {customer.salesCount ?? 0}
                    </span>
                  </td>

                  <td>
                    <span className="returns-count">
                      {customer.returnsCount ?? 0}
                    </span>
                  </td>

                  <td>
                    {formatAmount(customer.grossSales)}
                  </td>

                  <td className="returned-amount">
                    {formatAmount(customer.returnedAmount)}
                  </td>

                  <td className="net-sales">
                    {formatAmount(customer.netSales)}
                  </td>

                  <td>
                    <button
                      type="button"
                      className="view-customer-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        openCustomer(customer.customerName);
                      }}
                    >
                      View Sales →
                    </button>
                  </td>

                </tr>

              ))
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}
