
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const aiRoutes = require("./routes/ai");
const {router:authRoutes} = require("./routes/auth"); // ✅ only ONCE
const connectDB = require("./config/db");

const app = express();

app.use(cors(
    {
        origin:"*"
    }
));
app.use(express.json());
const healthRoutes = require("./routes/health");
app.use("/api/health", healthRoutes);
app.use("/api/ai", aiRoutes);

connectDB();
app.use("/api/auth", authRoutes);

// test route
app.get("/", (req, res) => {
    res.send("API Running...");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
