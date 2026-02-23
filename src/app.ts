import express from "express";
import cors from "cors";
import productRoutes from "./api/v1/routes/productRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1", productRoutes);

export default app;