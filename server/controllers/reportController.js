const Order = require("../models/Order");


exports.getReport = async (req, res) => {
  try {
    const range = req.query.range || "30";

    let startDate = new Date();
    let endDate = new Date();

    switch (range) {
      case "7":
        startDate.setDate(startDate.getDate() - 6);
        break;

      case "30":
        startDate.setDate(startDate.getDate() - 29);
        break;

      case "90":
        startDate.setDate(startDate.getDate() - 89);
        break;

      case "this-month":
        startDate = new Date(
          endDate.getFullYear(),
          endDate.getMonth(),
          1
        );
        break;

      case "last-month":
        startDate = new Date(
          endDate.getFullYear(),
          endDate.getMonth() - 1,
          1
        );

        endDate = new Date(
          endDate.getFullYear(),
          endDate.getMonth(),
          0,
          23,
          59,
          59
        );

        break;

      default:
        startDate.setDate(startDate.getDate() - 29);
    }

    startDate.setHours(0, 0, 0, 0);

    // ==========================
    // Daily Sales / Profit Report
    // ==========================

    const report = await Order.aggregate([
      {
        $match: {
        createdAt: {
            $gte: startDate,
            $lte: endDate,
        },
        status: "completed",
        }
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$createdAt",
            },
          },
          sales: {
            $sum: "$totalAmount",
          },
          profit: {
            $sum: "$profitAmount",
          },
          orders: {
            $sum: 1,
          },
        },
      },
      {
        $sort: {
          _id: 1,
        },
      },
    ]);

    // ==========================
    // Create complete 30-day data
    // ==========================

        let numberOfDays;

        switch (range) {
        case "7":
            numberOfDays = 7;
            break;

        case "30":
            numberOfDays = 30;
            break;

        case "90":
            numberOfDays = 90;
            break;

        case "this-month":
        case "last-month":
            numberOfDays =
            Math.floor(
                (endDate - startDate) /
                (1000 * 60 * 60 * 24)
            ) + 1;
            break;

        default:
            numberOfDays = 30;
        }

        const dailyData = [];

        for (let i = numberOfDays - 1; i >= 0; i--) {
        const date = new Date(endDate);
        date.setDate(endDate.getDate() - i);

        const key = date.toISOString().split("T")[0];

        const existing = report.find(r => r._id === key);

        dailyData.push({
            date: key,
            sales: existing ? existing.sales : 0,
            profit: existing ? existing.profit : 0,
            orders: existing ? existing.orders : 0,
        });
        }

    // ==========================
    // Top Selling Products
    // ==========================

    const topSellingProducts = await Order.aggregate([
      {
        $match: {
        createdAt: {
            $gte: startDate,
            $lte: endDate,
        },
        status: "completed",
        }
      },
      {
        $unwind: "$items",
      },
      {
        $group: {
          _id: "$items.productName",
          quantity: {
            $sum: "$items.quantity",
          },
          sales: {
            $sum: {
              $multiply: [
                "$items.salePrice",
                "$items.quantity",
              ],
            },
          },
        },
      },
      {
        $sort: {
          quantity: -1,
        },
      },
      {
        $limit: 5,
      },
    ]);

    // ==========================
    // Most Profitable Products
    // ==========================

    const topProfitProducts = await Order.aggregate([
      {
        $match: {
        createdAt: {
            $gte: startDate,
            $lte: endDate,
        },
        status: "completed",
        }
      },
      {
        $unwind: "$items",
      },
      {
        $group: {
          _id: "$items.productName",
          totalProfit: {
            $sum: {
              $multiply: [
                "$items.profit",
                "$items.quantity",
              ],
            },
          },
        },
      },
      {
        $sort: {
          totalProfit: -1,
        },
      },
      {
        $limit: 5,
      },
    ]);

    // ==========================
    // Payment Methods
    // ==========================

    const paymentMethods = await Order.aggregate([
      {
        $match: {
            createdAt: {
                $gte: startDate,
                $lte: endDate,
            },
            status: "completed",
            }
      },
      {
        $group: {
          _id: "$paymentMethod",
          totalSales: {
            $sum: "$totalAmount",
          },
          orders: {
            $sum: 1,
          },
        },
      },
      {
        $sort: {
          totalSales: -1,
        },
      },
    ]);

    // ==========================
    // Summary
    // ==========================

    const totalSales = dailyData.reduce(
      (sum, day) => sum + day.sales,
      0
    );

    const totalProfit = dailyData.reduce(
      (sum, day) => sum + day.profit,
      0
    );

    const totalOrders = dailyData.reduce(
      (sum, day) => sum + day.orders,
      0
    );

    const averageOrderValue =
      totalOrders > 0 ? totalSales / totalOrders : 0;

    // ==========================
    // Response
    // ==========================

    res.status(200).json({
      totalSales,
      totalProfit,
      totalOrders,
      averageOrderValue,
      dailyData,
      topSellingProducts,
      topProfitProducts,
      paymentMethods,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Failed to generate report",
    });
  }
};