// index.js
const express = require("express");
const cors = require("cors");
const dotenv = "dotenv";

require("dotenv").config(); // Simplified dotenv config

const { connectDB } = require("./config/db");

const app = express();

const corsOptions = {
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "https://bettertogether-clientside.web.app",
  ],
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(express.json());

// --- Define Routes ---
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/events", require("./routes/eventRoutes"));

app.get("/", (req, res) => {
  res.send("BetterTogether Server is running");
});

const PORT = process.env.PORT || 5000;

// --- Start Server ONLY After DB Connection is Successful ---
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to DB, server not starting.", err);
  });
