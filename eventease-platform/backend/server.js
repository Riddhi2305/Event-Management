const path = require("path");
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL ? [process.env.CLIENT_URL] : "*",
    credentials: true
  })
);
app.use(morgan("dev"));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/vendors", require("./routes/vendorRoutes"));
app.use("/api/services", require("./routes/serviceRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));
app.use("/api/payments", require("./routes/paymentRoutes"));

app.use(notFound);
app.use(errorHandler);

const start = async () => {
  try {
    const conn = await connectDB(process.env.MONGO_URI);
    const basePort = Number(process.env.PORT || 3000);
    const maxAttempts = 5;
    const startServer = (port, attemptsLeft) => {
      const server = app.listen(port, () => {
        console.log(`server running on port ${port}`);
      });
      server.on("error", (err) => {
        if (err && err.code === "EADDRINUSE" && attemptsLeft > 0) {
          const nextPort = port + 1;
          startServer(nextPort, attemptsLeft - 1);
        } else {
          process.exit(1);
        }
      });
    };
    startServer(basePort, maxAttempts);
  } catch (err) {
    console.error("db connection error");
    process.exit(1);
  }
};

start();
