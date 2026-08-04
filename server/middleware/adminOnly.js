module.exports = function (req, res, next) {
  if (!req.admin) {
    return res.status(401).json({
      msg: "Unauthorized",
    });
  }

  if (req.admin.role !== "admin") {
    return res.status(403).json({
      msg: "Access denied. Admin only.",
    });
  }

  next();
};