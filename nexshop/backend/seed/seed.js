
import dotenv from "dotenv";
import connectDB from "../config/db.js";

import User from "../models/User.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";

import { users, products } from "./data.js";

dotenv.config();

const importData = async () => {
  try {
    // Wait until MongoDB connects
    await connectDB();

    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    const createdUsers = await User.create(users);

    const adminUser = createdUsers.find(
      (user) => user.role === "admin"
    )?._id;

    await Product.insertMany(products);

    console.log("Data imported successfully!");
    console.log("Admin ID:", adminUser);
    console.log("Admin login: admin@nexshop.com / admin123");
    console.log("Customer login: user@nexshop.com / user1234");

    process.exit(0);

  } catch (error) {
    console.error("Error importing data:", error.message);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();

    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    console.log("Data destroyed successfully!");

    process.exit(0);

  } catch (error) {
    console.error("Error destroying data:", error.message);
    process.exit(1);
  }
};

if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}
