import express from "express";
import { createShop } from "../controllers/shopControllers";
import authMiddleware from "../middleware/authMiddleware";
 const router = express.Router();

 router.post("/", authMiddleware , createShop);
 export default router;