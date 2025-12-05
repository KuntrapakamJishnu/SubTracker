// server.js
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");
const subscriptionRoutes = require("./routes/subscriptions");

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();
app.use(express.json());

// ✅ Allowed origins
const allowedOrigins = [
  "http://localhost:5173",// if using local host
  "https://sub-tracker-rta4.vercel.ap",// use your vercel url (frontend)
  "https://subtracker-s362.onrender.com",// use your render url (backend)
];

// ✅ Proper CORS setup
app.use(
  cors({
    origin: function (origin, callback) {
      // allow REST tools or same-origin requests with no Origin header
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        console.log("❌ CORS blocked for origin:", origin);
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
  })
);

// ✅ API routes
app.use("/api/auth", authRoutes);
app.use("/api/subscriptions", subscriptionRoutes);

// ✅ Health check
app.get("/", (req, res) => {
  res.send("Backend running successfully!");
});

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
