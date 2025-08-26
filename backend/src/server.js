import "dotenv/config.js";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { connectDB } from "./config/db.js";
import { notFound, errorHandler } from "./middleware/error.js";

import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/products.routes.js";
import orderRoutes from "./routes/orders.routes.js";
import userRoutes from "./routes/users.routes.js";
import colorRoutes from "./routes/colors.routes.js";
import couponRoutes from "./routes/couponRoutes.js";

const app = express();

// middleware
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

// routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/users", userRoutes);
app.use("/api/colors", colorRoutes);
app.use("/api/coupons", couponRoutes);

// health
app.get("/api/health", (req, res) => res.json({ ok: true }));

// errors
app.use(notFound);
app.use(errorHandler);

// start
const PORT = process.env.PORT || 5000;
await connectDB(process.env.MONGO_URI);
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
