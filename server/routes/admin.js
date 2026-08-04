const express = require("express");
const auth = require("../middleware/auth");
const adminOnly = require("../middleware/adminOnly");
const {
  registerAdmin,
  loginAdmin,
  getCurrentAdmin,
  getUsers,
  getUserById,
  addUser,
  updateUser,
  deleteUser,
} = require("../controllers/adminController");

const router = express.Router();

// Routes
router.post("/register", adminOnly, registerAdmin);
router.post("/login", loginAdmin);
router.get("/me", auth, getCurrentAdmin);

router.get("/users", auth, adminOnly, getUsers);
router.get("/users/:id", auth, adminOnly, getUserById);
router.post("/users", auth, adminOnly, addUser);
router.put("/users/:id", auth, adminOnly, updateUser);
router.delete("/users/:id", auth, adminOnly, deleteUser);

module.exports = router;
