const Order = require("../models/Order");

exports.getPackingList = async (req, res) => {
  try {
    const { customers } = req.query;

    // Get all pending orders
    let query = { status: "pending" };

    // If customers were selected
    if (customers) {
      const customerNames = customers
        .split(",")
        .map(name => name.trim())
        .filter(Boolean);

      if (customerNames.length > 0) {
        query.customerName = { $in: customerNames };
      }
    }

    const orders = await Order.find(query);

    // Get customer list from ALL pending orders
    const allPendingOrders = await Order.find(
      { status: "pending" },
      { customerName: 1 }
    );

    const customerSet = new Set();

    allPendingOrders.forEach(order => {
      customerSet.add(order.customerName || "Walk-in");
    });

    const customerList = Array.from(customerSet).sort((a, b) =>
      a.localeCompare(b)
    );

    // Build packing list
    const packingMap = {};

    orders.forEach(order => {
      order.items.forEach(item => {
        const key = `${item.productName}-${item.slabLabel}`;

        if (!packingMap[key]) {
          packingMap[key] = {
            productName: item.productName,
            slabLabel: item.slabLabel,
            packets: 0,
            totalGrams: 0,
            customers: []
          };
        }

        packingMap[key].packets += item.quantity;

        packingMap[key].totalGrams +=
          item.quantity * (item.gramsUsed || 0);

        const customerName = order.customerName || "Walk-in";

        if (!packingMap[key].customers.includes(customerName)) {
          packingMap[key].customers.push(customerName);
        }
      });
    });

    res.json({
      customers: customerList,
      packingList: Object.values(packingMap)
    });

  } catch (err) {
    console.error("Packing error:", err);

    res.status(500).json({
      customers: [],
      packingList: []
    });
  }
};