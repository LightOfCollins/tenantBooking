import express, { type Express, type Request, type Response } from "express";
import authRoutes from "../routes/auth.routes.js";
const app: Express = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/health", (req: Request, res: Response) => {
  res.status(200).json({ message: "Api is healthy" });
});

app.use("/api", authRoutes);
export default app;
