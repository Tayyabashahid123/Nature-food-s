import { useEffect, useMemo, useState } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";

import "../../styles/admin/CustomerSalesDetail.css";
import API_URL from "../../config";

export default function CustomerSalesDetail() {
  const { customerName } = useParams();
  const navigate = useNavigate();

  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const token = localStorage.getItem("token");

  const decodedCustomerName = decodeURIComponent(
    customerName || ""
  );

  // =====================================
  // Fetch customer's sales
  // =====================================

  useEffect(() => {
    const fetchCustomerSales = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          `${API_URL}/api/orders/customer-sales/${encodeURIComponent(
            decodedCustomerName
          )}`,
          {
            headers: {
              "x-auth-token": token,
            },
          }
        );

        if (!res.ok) {
          throw new Error(
            "Failed to fetch customer sales"
          );
        }

        const data = await res.json();

        console.log(
          "Customer sales detail:",
          data
        );

        setSales(
          Array.isArray(data) ? data : []
        );
      } catch (err) {
        console.error(
          "Customer sales error:",
          err
        );

        setSales([]);
      } finally {
        setLoading(false);
      }
    };

    if (token && decodedCustomerName) {
      fetchCustomerSales();
    } else {
      setLoading(false);
    }
  }, [token, decodedCustomerName]);

  // =====================================
  // Filter sales
  // =====================================

  const filteredSales = useMemo(() => {
    const searchValue = search
      .trim()
      .toLowerCase();

    return sales.filter((sale) => {
      const saleId = String(
        sale._id || ""
      ).toLowerCase();

      const matchesSearch =
        !searchValue ||
        saleId.includes(searchValue);

      const matchesFilter =
        filter === "all" ||
        (filter === "sales" &&
          sale.status === "completed") ||
        (filter === "returns" &&
          sale.status === "returned");

      return (
        matchesSearch &&
        matchesFilter
      );
    });
  }, [sales, search, filter]);

  // =====================================
  // Summary
  // =====================================

  const summary = useMemo(() => {
    const completed = sales.filter(
      (sale) =>
        sale.status === "completed"
    );

    const returned = sales.filter(
      (sale) =>
        sale.status === "returned"
    );

    const grossSales = completed.reduce(
      (sum, sale) =>
        sum +
        Number(
          sale.totalAmount || 0
        ),
      0
    );

    const returnedAmount = returned.reduce(
      (sum, sale) =>
        sum +
        Number(
          sale.totalAmount || 0
        ),
      0
    );

    return {
      salesCount: completed.length,
      returnsCount: returned.length,
      grossSales,
      returnedAmount,
      netSales:
        grossSales -
        returnedAmount,
    };
  }, [sales]);

  // =====================================
  // Format currency
  // =====================================

  const formatAmount = (amount) => {
    return `Rs ${Number(
      amount || 0
    ).toLocaleString("en-PK", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  // =====================================
  // Open sale
  // =====================================

  const openSale = (id) => {
    navigate(`/admin/sales/${id}`, {
      state: {
        from: `/admin/customer-sales/${encodeURIComponent(
          decodedCustomerName
        )}`,
      },
    });
  };

  // =====================================
  // Date formatting
  // =====================================

  const formatDate = (sale) => {
    const date =
      sale.status === "returned"
        ? sale.returnedAt
        : sale.saledAt ||
          sale.createdAt;

    if (!date) {
      return "-";
    }

    return new Date(
      date
    ).toLocaleDateString("en-GB");
  };

  // =====================================
  // Back to customers
  // =====================================

  const handleBack = () => {
    navigate("/admin/customer-sales");
  };

  // =====================================
  // Render
  // =====================================

  return (
    <div className="customer-sales-container">

      {/* BACK BUTTON */}

      <button
        type="button"
        className="customer-sales-back-btn"
        onClick={handleBack}
      >
        ← Back to Customer Sales
      </button>


      {/* HEADER */}

      <div className="customer-detail-header">

        <div>
          <h2>
            {decodedCustomerName}
          </h2>

          <p>
            Sales and return history
          </p>
        </div>

      </div>


      {/* SUMMARY */}

      <div className="customer-summary">

        <div className="customer-summary-card">

          <span>Sales</span>

          <strong>
            {summary.salesCount}
          </strong>

        </div>


        <div className="customer-summary-card">

          <span>Returns</span>

          <strong>
            {summary.returnsCount}
          </strong>

        </div>


        <div className="customer-summary-card">

          <span>Gross Sales</span>

          <strong>
            {formatAmount(
              summary.grossSales
            )}
          </strong>

        </div>


        <div className="customer-summary-card">

          <span>Returned</span>

          <strong>
            {formatAmount(
              summary.returnedAmount
            )}
          </strong>

        </div>


        <div className="customer-summary-card">

          <span>Net Sales</span>

          <strong>
            {formatAmount(
              summary.netSales
            )}
          </strong>

        </div>

      </div>


      {/* FILTERS */}

      <div className="customer-detail-controls">

        <input
          type="text"
          placeholder="🔍 Search sale ID..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />


        <select
          value={filter}
          onChange={(e) =>
            setFilter(e.target.value)
          }
        >

          <option value="all">
            All Sales & Returns
          </option>

          <option value="sales">
            Sales Only
          </option>

          <option value="returns">
            Returns Only
          </option>

        </select>

      </div>


      {/* SALES TABLE */}

      <div className="customer-sales-table-wrapper">

        <table className="customer-sales-table">

          <thead>

            <tr>
              <th>Date</th>
              <th>Sale ID</th>
              <th>Type</th>
              <th>Items</th>
              <th>Amount</th>
              <th>Payment</th>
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

            ) : filteredSales.length === 0 ? (

              /* EMPTY */

              <tr>

                <td
                  colSpan="7"
                  className="empty-row"
                >
                  {search
                    ? "No sales match your search."
                    : "No sales found for this customer."}
                </td>

              </tr>

            ) : (

              /* SALES */

              filteredSales.map((sale) => {

                const isReturn =
                  sale.status ===
                  "returned";

                return (
                  <tr
                    key={sale._id}
                    className="customer-sale-row"
                    onClick={() =>
                      openSale(sale._id)
                    }
                  >

                    {/* DATE */}

                    <td>
                      {formatDate(sale)}
                    </td>


                    {/* SALE ID */}

                    <td className="sale-id">

                      #{String(
                        sale._id
                      ).slice(-8)}

                    </td>


                    {/* TYPE */}

                    <td>

                      <span
                        className={
                          isReturn
                            ? "sale-type returned"
                            : "sale-type completed"
                        }
                      >
                        {isReturn
                          ? "Returned"
                          : "Sale"}
                      </span>

                    </td>


                    {/* ITEMS */}

                    <td>
                      {sale.items?.length ||
                        0}
                    </td>


                    {/* AMOUNT */}

                    <td
                      className={
                        isReturn
                          ? "returned-sale-amount"
                          : ""
                      }
                    >

                      {isReturn
                        ? "-"
                        : ""}

                      {formatAmount(
                        sale.totalAmount
                      )}

                    </td>


                    {/* PAYMENT */}

                    <td>
                      {sale.paymentMethod ||
                        "-"}
                    </td>


                    {/* ACTION */}

                    <td>

                      <button
                        type="button"
                        className="view-sale-btn"
                        onClick={(e) => {
                          e.stopPropagation();

                          openSale(
                            sale._id
                          );
                        }}
                      >
                        View →
                      </button>

                    </td>

                  </tr>
                );
              })
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}