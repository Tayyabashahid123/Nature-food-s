import React, { useEffect, useMemo, useState } from "react";
import "../../styles/admin/Packing.css";
import API_URL from "../../config";

export default function Packing() {
  const [packingList, setPackingList] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [customerSearch, setCustomerSearch] = useState("");
  const [sortBy, setSortBy] = useState("az");
  const [selectedCustomers, setSelectedCustomers] = useState([]);
  const [customerDropdownOpen, setCustomerDropdownOpen] = useState(false);

  const token = localStorage.getItem("token");

  // ==========================
  // Fetch packing list
  // ==========================

useEffect(() => {
  if (!token) return;

  const fetchPacking = async () => {
    try {
      const response = await fetch(`${API_URL}/api/packing`, {
        headers: {
          "x-auth-token": token,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch packing list");
      }

      const data = await response.json();

      console.log("Packing API response:", data);

      setPackingList(
        Array.isArray(data.packingList)
          ? data.packingList
          : []
      );

      setCustomers(
        Array.isArray(data.customers)
          ? data.customers
          : []
      );

    } catch (err) {
      console.error("Failed to fetch packing list:", err);

      setPackingList([]);
      setCustomers([]);
    }
  };

  fetchPacking();
}, [token]);

  console.log("packingList", packingList)

  // ==========================
  // Get unique customers
  // ==========================

  useEffect(() => {
    const uniqueCustomers = [
      ...new Set(
        packingList.flatMap((item) =>
          Array.isArray(item.customers) ? item.customers : []
        )
      ),
    ].sort((a, b) => a.localeCompare(b));

    setCustomers(uniqueCustomers);
  }, [packingList]);

  // ==========================
  // Customer search
  // ==========================

  const filteredCustomers = customers.filter((customer) =>
    customer.toLowerCase().includes(customerSearch.toLowerCase())
  );

  // ==========================
  // Toggle customer
  // ==========================

  const toggleCustomer = (customer) => {
    setSelectedCustomers((prev) =>
      prev.includes(customer)
        ? prev.filter((item) => item !== customer)
        : [...prev, customer]
    );
  };

  // ==========================
  // Clear customers
  // ==========================

  const clearCustomers = () => {
    setSelectedCustomers([]);
  };

  // ==========================
  // Filter + Sort packing list
  // ==========================

  const filteredList = useMemo(() => {
    let result = packingList.filter((item) =>
      (item.productName ?? "")
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    // Customer filtering
    if (selectedCustomers.length > 0) {
      result = result
        .map((item) => {
          const matchingCustomers = (item.customers || []).filter((customer) =>
            selectedCustomers.includes(customer)
          );

          return {
            ...item,
            matchingCustomers,
          };
        })
        .filter((item) => item.matchingCustomers.length > 0);
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === "az") {
        return (a.productName ?? "").localeCompare(
          b.productName ?? ""
        );
      }

      if (sortBy === "qty") {
        return (b.packets ?? 0) - (a.packets ?? 0);
      }

      return 0;
    });

    return result;
  }, [packingList, search, selectedCustomers, sortBy]);

  // ==========================
  // Calculate summary
  // ==========================

  const summary = useMemo(() => {
    let totalPackets = 0;
    let totalGrams = 0;

    filteredList.forEach((item) => {
      let quantity = item.packets ?? 0;

      // When customers are selected, calculate only
      // the packets belonging to selected customers.
      if (selectedCustomers.length > 0) {
        const matchingCustomers = item.matchingCustomers || [];

        const totalCustomers = item.customers?.length || 0;

        if (totalCustomers > 0) {
          quantity = Math.round(
            (item.packets * matchingCustomers.length) /
              totalCustomers
          );
        }
      }

      totalPackets += quantity;

      const gramsPerPacket =
        item.packets > 0
          ? (item.totalGrams || 0) / item.packets
          : 0;

      totalGrams += quantity * gramsPerPacket;
    });

    return {
      customers: selectedCustomers.length > 0 ? selectedCustomers.length : customers.length,
      products: filteredList.length,
      packets: totalPackets,
      kilograms: totalGrams / 1000,
    };
  }, [filteredList, selectedCustomers]);

  // ==========================
  // Print
  // ==========================

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="packing-container">

      {/* =========================
          HEADER
      ========================= */}

      <div className="packing-header">

        <div>
          <h1>Packing List</h1>
          <p>
            Track packed quantities and customer orders
          </p>
        </div>

        <button
          className="print-btn"
          onClick={handlePrint}
        >
          🖨 Print List
        </button>

      </div>

      <div className="packing-card">

        {/* =========================
            CONTROLS
        ========================= */}

        <div className="controls">

          {/* Product search */}

          <input
            type="text"
            placeholder="🔍 Search product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Customer selector */}

          <div className="customer-dropdown">

            <button
              type="button"
              className="customer-dropdown-button"
              onClick={() =>
                setCustomerDropdownOpen(
                  !customerDropdownOpen
                )
              }
            >
              <span>
                👥{" "}
                {selectedCustomers.length > 0
                  ? `${selectedCustomers.length} customers selected`
                  : "Select customers"}
              </span>

              <span>
                {customerDropdownOpen ? "▲" : "▼"}
              </span>
            </button>

            {customerDropdownOpen && (
              <div className="customer-dropdown-menu">

                <div className="customer-dropdown-header">

                  <input
                    type="text"
                    placeholder="Search customers..."
                    value={customerSearch}
                    onChange={(e) =>
                      setCustomerSearch(e.target.value)
                    }
                  />

                  {selectedCustomers.length > 0 && (
                    <button
                      type="button"
                      onClick={clearCustomers}
                    >
                      Clear
                    </button>
                  )}

                </div>

                <div className="customer-list">

                  {filteredCustomers.length > 0 ? (
                    filteredCustomers.map((customer) => (
                      <label
                        key={customer}
                        className="customer-option"
                      >

                        <input
                          type="checkbox"
                          checked={selectedCustomers.includes(
                            customer
                          )}
                          onChange={() =>
                            toggleCustomer(customer)
                          }
                        />

                        <span>{customer}</span>

                      </label>
                    ))
                  ) : (
                    <div className="no-customers">
                      No customers found
                    </div>
                  )}

                </div>

              </div>
            )}

          </div>

          {/* Sort */}

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="az">
              Sort: A - Z
            </option>

            <option value="qty">
              Sort: Highest Packets
            </option>
          </select>

        </div>

        {/* =========================
            SELECTED CUSTOMER PILLS
        ========================= */}

        {selectedCustomers.length > 0 && (
          <div className="selected-customers">

            <span className="selected-label">
              Customers:
            </span>

            {selectedCustomers.map((customer) => (
              <span
                key={customer}
                className="customer-pill"
              >
                {customer}

                <button
                  type="button"
                  onClick={() =>
                    toggleCustomer(customer)
                  }
                >
                  ×
                </button>
              </span>
            ))}

            <button
              type="button"
              className="clear-customers"
              onClick={clearCustomers}
            >
              Clear all
            </button>

          </div>
        )}

        {/* =========================
            SUMMARY
        ========================= */}

        <div className="packing-summary">

          <div className="summary-card">

            <div className="summary-icon">
              👥
            </div>

            <div>
              <span>Customers</span>
              <strong>
                {summary.customers}
              </strong>
            </div>

          </div>

          <div className="summary-card">

            <div className="summary-icon">
              📦
            </div>

            <div>
              <span>Products</span>
              <strong>
                {summary.products}
              </strong>
            </div>

          </div>

          <div className="summary-card">

            <div className="summary-icon">
              🧺
            </div>

            <div>
              <span>Total Packets</span>
              <strong>
                {summary.packets}
              </strong>
            </div>

          </div>

          <div className="summary-card">

            <div className="summary-icon">
              ⚖️
            </div>

            <div>
              <span>Total Weight</span>
              <strong>
                {summary.kilograms.toFixed(2)} kg
              </strong>
            </div>

          </div>

        </div>

        {/* =========================
            PRINT DATE
        ========================= */}
        <div className="print-date">

          <div>
            <strong>Packing List</strong>
            <span>Generated: {new Date().toLocaleString()}</span>
          </div>

          <div className="print-customer-count">
            Customers:{" "}
            {selectedCustomers.length > 0
              ? selectedCustomers.length : customers.length}
          </div>

        </div>

        {/* =========================
            TABLE
        ========================= */}

        <div className="table-wrapper">

          <table className="packing-table">

            <thead>

              <tr>
                <th>Product</th>
                <th>Slab</th>
                <th>Packets</th>
                <th>Total Grams</th>
                <th>Customers</th>
              </tr>

            </thead>

            <tbody>

              {filteredList.length > 0 ? (

                filteredList.map((item) => {

                  let packets = item.packets ?? 0;
                  let totalGrams = item.totalGrams ?? 0;

                  if (
                    selectedCustomers.length > 0
                  ) {

                    const matchingCustomers =
                      item.matchingCustomers || [];

                    const totalCustomers =
                      item.customers?.length || 0;

                    if (totalCustomers > 0) {

                      packets = Math.round(
                        (item.packets *
                          matchingCustomers.length) /
                          totalCustomers
                      );

                      totalGrams =
                        Math.round(
                          (item.totalGrams *
                            matchingCustomers.length) /
                            totalCustomers
                        );

                    }

                  }

                  return (
                    <tr
                      key={`${item.productName}-${item.slabLabel}`}
                    >

                      <td className="product-name">
                        {item.productName}
                      </td>

                      <td>
                        {item.slabLabel}
                      </td>

                      <td>
                        <span className="packets-pill">
                          {packets}
                        </span>
                      </td>

                      <td>
                        {totalGrams} g
                      </td>

                      <td>

                        {selectedCustomers.length > 0
                          ? item.matchingCustomers?.join(
                              ", "
                            ) || "-"
                          : Array.isArray(
                              item.customers
                            ) &&
                            item.customers.length > 0
                          ? item.customers.join(", ")
                          : "-"}

                      </td>

                    </tr>
                  );
                })

              ) : (

                <tr>

                  <td
                    colSpan="5"
                    className="empty-row"
                  >
                    No pending packing items
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* =========================
            PRINT TOTAL
        ========================= */}

        <div className="print-total">

          <strong>Total</strong>

          <span>
            {summary.packets} packets
          </span>

          <span>
            {summary.kilograms.toFixed(2)} kg
          </span>

        </div>

      </div>

    </div>
  );
}