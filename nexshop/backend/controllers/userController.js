import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import Order from "../models/Order.js";

// @desc    Get all users
// @route   GET /api/users
// @access  Private/Admin
export const getUsers = asyncHandler(async (req, res) => {
  const { search, role, status } = req.query;
  const query = {};

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
    ];
  }
  if (role && role !== "All") query.role = role;
  if (status && status !== "All") query.status = status;

  const users = await User.find(query).sort({ createdAt: -1 });
  res.json(users);
});

// @desc    Get single user by id
// @route   GET /api/users/:id
// @access  Private/Admin
export const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  res.json(user);
});

// @desc    Update user (role/status) by admin
// @route   PUT /api/users/:id
// @access  Private/Admin
export const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  if (req.body.status) user.status = req.body.status;
  if (req.body.role) user.role = req.body.role;

  const updated = await user.save();
  res.json(updated);
});

// @desc    Delete a user (non-admin only)
// @route   DELETE /api/users/:id
// @access  Private/Admin
export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  if (user.role === "admin") {
    res.status(400);
    throw new Error("Admin accounts cannot be deleted");
  }

  await user.deleteOne();
  res.json({ message: "User deleted" });
});

// @desc    Get admin dashboard summary stats
// @route   GET /api/users/stats/dashboard
// @access  Private/Admin
export const getDashboardStats = asyncHandler(async (req, res) => {
  const totalCustomers = await User.countDocuments({ role: "customer" });
  const orders = await Order.find();
  const totalOrders = orders.length;
  const totalRevenue = orders
    .filter((o) => o.isPaid)
    .reduce((acc, o) => acc + o.totalPrice, 0);

  const statusCounts = orders.reduce((acc, o) => {
    acc[o.status] = (acc[o.status] || 0) + 1;
    return acc;
  }, {});

  // Monthly revenue for last 6 months
  const now = new Date();
  const monthly = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const label = d.toLocaleString("default", { month: "short" });
    const total = orders
      .filter((o) => {
        const od = new Date(o.createdAt);
        return (
          od.getFullYear() === d.getFullYear() && od.getMonth() === d.getMonth()
        );
      })
      .reduce((acc, o) => acc + o.totalPrice, 0);
    monthly.push({ month: label, total });
  }

  const recentOrders = await Order.find()
    .populate("user", "name email")
    .sort({ createdAt: -1 })
    .limit(5);

  res.json({
    totalRevenue,
    totalOrders,
    totalCustomers,
    statusCounts,
    monthlyRevenue: monthly,
    recentOrders,
  });
});
