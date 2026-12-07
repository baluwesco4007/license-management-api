import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import licenseRoutes from "./routes/license.routes";
import authRoutes from "./routes/auth.routes";
import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "License Management API is running",
  });
});

app.use("/api/licenses", licenseRoutes);
app.use("/api/auth", authRoutes);

app.use(errorMiddleware);

export default app;
