import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import "../../styles/admin/SaleReceipt.css";
import API_URL from "../../config";

export default function SaleReceipt() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [sale, setSale] = useState(null);
  const [error, setError] = useState("");

  const receiptRef = useRef(null);

  const token = localStorage.getItem("token");

  // =========================================================
  // FETCH SALE
  // =========================================================

  useEffect(() => {
    const fetchSale = async () => {
      try {
        const res = await fetch(`${API_URL}/api/orders/${id}`, {
          headers: {
            "x-auth-token": token,
          },
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch receipt");
        }

        if (!["completed", "returned"].includes(data.status)) {
          setError("This order cannot be printed.");
          return;
        }

        setSale(data);
      } catch (err) {
        console.error(err);
        setError(err.message || "Failed to fetch receipt");
      }
    };

    fetchSale();
  }, [id, token]);

  // =========================================================
  // BACK
  // =========================================================

  const goBack = () => {
    if (location.state?.from) {
      navigate(location.state.from);
      return;
    }

    if (sale?.status === "returned") {
      navigate("/admin/return");
    } else {
      navigate("/admin/sales");
    }
  };

  // =========================================================
  // PRINT RECEIPT
  // =========================================================

  const printReceipt = () => {
    if (!receiptRef.current) {
      alert("Receipt is not ready yet.");
      return;
    }

    const receiptHTML = receiptRef.current.innerHTML;

    const printWindow = window.open(
      "",
      "_blank",
      "width=900,height=700"
    );

    if (!printWindow) {
      alert(
        "Print window was blocked by your browser. Please allow pop-ups for this site."
      );
      return;
    }

    printWindow.document.open();

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8" />
          <title>Nature's Food Receipt</title>

          <style>
            @page {
              size: A4;
              margin: 15mm;
            }

            * {
              box-sizing: border-box;
            }

            html,
            body {
              margin: 0;
              padding: 0;
              background: #ffffff;
              color: #111827;
              font-family: Arial, Helvetica, sans-serif;
            }

            body {
              width: 100%;
            }

            .receipt-container {
              width: 100%;
              max-width: 760px;
              margin: 0 auto;
              padding: 28px 32px;
              background: #ffffff;
              color: #111827;
            }

            .company-detail {
              text-align: center;
              margin-bottom: 16px;
            }

            .company-detail h1 {
              margin: 0 0 5px;
              font-size: 25px;
              font-weight: 700;
            }

            .company-detail p {
              margin: 3px 0;
              font-size: 13px;
            }

            .company-detail h2 {
              margin: 12px 0 0;
              font-size: 18px;
              font-weight: 700;
              letter-spacing: 0.5px;
            }

            .company-detail.return h2 {
              color: #dc2626;
            }

            .receipt-container hr {
              border: 0;
              border-top: 1px solid #9ca3af;
              margin: 14px 0;
            }

            .sale-detail {
              display: flex;
              justify-content: space-between;
              gap: 30px;
              margin-bottom: 14px;
              font-size: 13px;
              line-height: 1.5;
            }

            .sale-detail > div {
              flex: 1;
            }

            .sale-detail > div:last-child {
              text-align: right;
            }

            .sale-detail p {
              margin: 3px 0;
            }

            .table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 8px;
              font-size: 13px;
            }

            .table thead {
              border-top: 1px solid #9ca3af;
              border-bottom: 1px solid #9ca3af;
            }

            .table th {
              padding: 8px 7px;
              font-weight: 700;
              text-align: left;
            }

            .table td {
              padding: 8px 7px;
              vertical-align: middle;
              border-bottom: 1px solid #e5e7eb;
            }

            .table th:nth-child(1),
            .table td:nth-child(1) {
              width: 40px;
              text-align: center;
            }

            .table th:nth-child(2),
            .table td:nth-child(2) {
              text-align: left;
            }

            .table th:nth-child(3),
            .table td:nth-child(3) {
              text-align: right;
              white-space: nowrap;
            }

            .table th:nth-child(4),
            .table td:nth-child(4) {
              text-align: center;
              white-space: nowrap;
            }

            .table th:nth-child(5),
            .table td:nth-child(5) {
              text-align: right;
              white-space: nowrap;
            }

            .table th:last-child,
            .table td:last-child {
              text-align: right;
              white-space: nowrap;
            }

            .payment-detail {
              margin-top: 12px;
              font-size: 14px;
            }

            .payment-detail p {
              display: flex;
              justify-content: space-between;
              align-items: center;
              margin: 6px 0;
            }

            .payment-detail .grand-total {
              margin-top: 10px;
              padding-top: 10px;
              border-top: 1px solid #9ca3af;
              font-size: 16px;
              font-weight: 700;
            }

            .thankyou-note {
              text-align: center;
              margin-top: 16px;
              padding-top: 12px;
              border-top: 1px solid #9ca3af;
              font-size: 12px;
              color: #4b5563;
            }

            .thankyou-note p {
              margin: 0;
            }

            @media print {
              .receipt-container {
                max-width: none;
                width: 100%;
                margin: 0;
                padding: 0;
              }
            }
          </style>
        </head>

        <body>

          ${receiptHTML}

          <script>
            window.onload = function () {
              setTimeout(function () {
                window.focus();
                window.print();
              }, 500);
            };

            window.onafterprint = function () {
              window.close();
            };
          </script>

        </body>
      </html>
    `);

    printWindow.document.close();
  };

  // =========================================================
  // RETURN SALE
  // =========================================================

  const returnSale = async () => {
    if (!window.confirm("Are you sure you want to return this sale?")) {
      return;
    }

    try {
      const res = await fetch(
        `${API_URL}/api/orders/${id}/return`,
        {
          method: "PATCH",
          headers: {
            "x-auth-token": token,
          },
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Return failed");
      }

      setSale(data);

      alert("Sale returned successfully");

      navigate(`/admin/sales/${id}`, {
        replace: true,
        state: {
          from: location.state?.from || "/admin/sales",
        },
      });
    } catch (err) {
      console.error(err);
      alert(err.message || "Return failed");
    }
  };

  // =========================================================
  // MARK PAYMENT AS PAID
  // =========================================================

  const paymentDone = async () => {
    try {
      const res = await fetch(
        `${API_URL}/api/orders/${id}/pay`,
        {
          method: "PATCH",
          headers: {
            "x-auth-token": token,
          },
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Failed to update payment"
        );
      }

      setSale(data);

      alert("Payment marked as paid.");
    } catch (err) {
      console.error(err);

      alert(
        err.message || "Failed to update payment."
      );
    }
  };

  // =========================================================
  // LOADING / ERROR
  // =========================================================

  if (error) {
    return (
      <p
        style={{
          color: "red",
          padding: "20px",
        }}
      >
        {error}
      </p>
    );
  }

  if (!sale) {
    return (
      <p
        style={{
          padding: "20px",
        }}
      >
        Loading receipt...
      </p>
    );
  }

  // =========================================================
  // SALE VALUES
  // =========================================================

  const isReturn = sale.status === "returned";

  const isPaid = sale.paymentMethod === "paid";

  const items = Array.isArray(sale.items)
    ? sale.items
    : [];

  const subtotal = Number(sale.subtotal || 0);

  const discountAmount = Number(
    sale.discountAmount || 0
  );

  const totalAmount = Number(
    sale.totalAmount || 0
  );

  const isItemDiscount =
    sale.discountType === "item";

  // =========================================================
  // JSX
  // =========================================================

  return (
    <div className="receipt-page">

      {/* ACTION BUTTONS */}
      <div className="receipt-actions">

        <button
          className="back-btn"
          onClick={goBack}
        >
          ← Back
        </button>

        <button
          className="print-btn"
          onClick={printReceipt}
        >
          Print Receipt
        </button>

        {!isReturn && (
          <>
            <button
              className="return-btn"
              onClick={returnSale}
            >
              Return Sale
            </button>

            {!isPaid && (
              <button
                className="paid-btn"
                onClick={paymentDone}
              >
                Paid
              </button>
            )}
          </>
        )}

      </div>

      {/* RECEIPT */}
      <div
        className="receipt-container"
        ref={receiptRef}
      >

        {/* HEADER */}
        <div
          className={`company-detail ${
            isReturn ? "return" : ""
          }`}
        >

          <h1>Nature's Food</h1>

          <p>
            Commercial Canal City, Lahore
          </p>

          <p>
            📞 0321-9488975
          </p>

          <h2>
            {isReturn
              ? "SALE RETURN"
              : "INVOICE"}
          </h2>

        </div>

        <hr />

        {/* SALE INFORMATION */}
        <div className="sale-detail">

          <div>

            <p>
              <strong>Customer:</strong>{" "}
              {sale.customerName || "Walk-in"}
            </p>

            <p>
              <strong>Payment:</strong>{" "}
              {sale.paymentMethod}
            </p>

          </div>

          <div>

            <p>
              <strong>Cashier:</strong> Admin
            </p>

            <p>
              <strong>Sale Date:</strong>{" "}
              {sale.saledAt &&
                new Date(
                  sale.saledAt
                ).toLocaleString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: true,
                })}
            </p>

            {sale.paidAt && (
              <p>
                <strong>Paid Date:</strong>{" "}
                {new Date(
                  sale.paidAt
                ).toLocaleString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: true,
                })}
              </p>
            )}

          </div>

        </div>

        {/* ITEMS */}
        <table className="table">

          <thead>
            <tr>

              <th>#</th>

              <th>Item</th>

              <th>Price</th>

              <th>Qty</th>

              {isItemDiscount && (
                <th>Discount</th>
              )}

              <th>Total</th>

            </tr>
          </thead>

          <tbody>

            {items.map((item, i) => {

              const salePrice =
                Number(item.salePrice || 0);

              const quantity =
                Number(item.quantity || 0);

              const lineSubtotal =
                salePrice * quantity;

              const lineDiscount =
                Number(
                  item.discountAmount || 0
                );

              const lineTotal =
                lineSubtotal - lineDiscount;

              return (
                <tr
                  key={`${item.productId}-${i}`}
                >

                  <td>
                    {i + 1}
                  </td>

                  <td>
                    {item.productName}

                    {item.slabLabel
                      ? ` (${item.slabLabel})`
                      : ""}
                  </td>

                  <td>
                    Rs{" "}
                    {salePrice.toFixed(2)}
                  </td>

                  <td>
                    {quantity}
                  </td>

                  {isItemDiscount && (
                    <td>
                      Rs{" "}
                      {lineDiscount.toFixed(2)}

                      {item.discountPercent
                        ? ` (${item.discountPercent}%)`
                        : ""}
                    </td>
                  )}

                  <td>
                    Rs{" "}
                    {isReturn
                      ? `-${lineTotal.toFixed(2)}`
                      : lineTotal.toFixed(2)}
                  </td>

                </tr>
              );
            })}

          </tbody>

        </table>

        <hr />

        {/* PAYMENT SUMMARY */}
        <div className="payment-detail">

          <p>
            <span>
              Subtotal
            </span>

            <span>
              Rs {subtotal.toFixed(2)}
            </span>
          </p>

          <p>
            <span>
              Discount
              {isItemDiscount
                ? " (per item)"
                : ""}
            </span>

            <span>
              Rs{" "}
              {discountAmount.toFixed(2)}
            </span>
          </p>

          <p className="grand-total">

            <span>
              {isReturn
                ? "Refunded Amount"
                : "Final Paid"}
            </span>

            <span>
              Rs{" "}
              {isReturn
                ? `-${totalAmount.toFixed(2)}`
                : totalAmount.toFixed(2)}
            </span>

          </p>

        </div>

        <hr />

        {/* FOOTER */}
        <div className="thankyou-note">

          {isReturn ? (
            <p>
              <strong>
                Sale Returned Successfully
              </strong>
            </p>
          ) : (
            <p>
              Thank you for shopping with us ❤️
            </p>
          )}

        </div>

      </div>
    </div>
  );
}