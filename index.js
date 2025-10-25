const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const employeeRoutes = require("./Routes/Employeeroutes");

dotenv.config();
const app = express();

// ✅ Middleware
app.use(bodyParser.json());

// ✅ MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Mongodb connected successfully");
  })
  .catch((error) => {
    console.log("❌ MongoDB connection error:", error);
  });

// ✅ Routes
app.use("/employees", employeeRoutes);

// ✅ Start server
app.listen(3000, () => {
  console.log("🚀 Server running successfully on port 3000");
});
