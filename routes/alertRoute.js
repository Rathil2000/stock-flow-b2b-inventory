import express from "express";
import { getStockAlert } from "../controllers/alertController.js";

const alertRoutes = express.Router();

alertRoutes.get("/companies/:companyId/alerts/low-stock",getStockAlert);

export default alertRoutes;