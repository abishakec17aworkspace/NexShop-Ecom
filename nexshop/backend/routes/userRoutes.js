import express from "express";
import {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  getDashboardStats,
} from "../controllers/userController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/stats/dashboard", protect, admin, getDashboardStats);
router.route("/").get(protect, admin, getUsers);
router
  .route("/:id")
  .get(protect, admin, getUserById)
  .put(protect, admin, updateUser)
  .delete(protect, admin, deleteUser);

export default router;
