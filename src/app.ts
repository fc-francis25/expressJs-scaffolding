import express from "express";
import cors from "cors";
import morgan from "morgan";
import advertisingRoutes from "./routes/advertising";
import analyticsRoutes from "./routes/analytics";
import errorHandler from "./middleware/errorHandler";

const app = express();

// Middleware



app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

// routes
app.use("/api/advertising", advertisingRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use(errorHandler);

export default app;
