import express from "express"
import { login, Register } from "../controller/authController.js"
const router = express.Router()

router.post("/",login)
router.post("/register",Register)


export default router