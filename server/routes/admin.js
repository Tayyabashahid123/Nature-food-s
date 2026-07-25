const express = require("express");
const auth = require("../middleware/auth");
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
router.post("/register", registerAdmin);
router.post("/login", loginAdmin);
router.get("/me", auth, getCurrentAdmin);

router.get("/users", auth, getUsers);
router.get("/users/:id", auth, getUserById);
router.post("/users", auth, addUser);
router.put("/users/:id", auth, updateUser);
router.delete("/users/:id", auth, deleteUser);

module.exports = router;
