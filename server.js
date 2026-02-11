require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const User = require("./models/User");

// Middleware
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("Lab 04 – Mongoose Validation API is running");
});

app.post("/users", async (req, res) => {
  try {
    const newUser = new User(req.body);
    const savedUser = await newUser.save();

    res.status(201).json({
      message: "User inserted successfully",
      data: savedUser,
    });
  } catch (err) {
    res.status(400).json({
      error: err.message,
    });
  }
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

app.listen(8081, () => {
  console.log("Server running on http://localhost:8081");
});
