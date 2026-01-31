import express from "express";
import {
  addOrUpdateProfile,
  getProfile,
} from "../controller/userController.js";
import { verifyToken } from "../middleware/protect.js";
const router = express.Router();

router.get("/", verifyToken, getProfile);
router.post("/", verifyToken, addOrUpdateProfile);

export default router;
