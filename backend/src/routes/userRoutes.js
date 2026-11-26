import express from "express";

import { registerUser , loginUser, getMyProfile} from "../controllers/userControllers.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router =express.Router();
 //register user
 router.post("/register", registerUser);
 router.post("/login" , loginUser);
 router.get("/profile", authMiddleware , getMyProfile)
 export default router;