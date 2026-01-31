import express from "express";
import { changeStatus, deleteUser, getUsers } from "../controller/adminController.js";
import { verifyAdmin, verifyToken } from "../middleware/protect.js";
const router = express.Router();

router.get("/users", verifyToken, getUsers);
router.patch("/users/:id/status", verifyToken, verifyAdmin, changeStatus);
router.delete("/users/:id/delete", verifyToken, verifyAdmin, deleteUser);

export default router;
