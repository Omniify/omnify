import { Router } from "express";
import { Login, Register } from "../services/auth/auth";

const router=Router();

// auth route
router.post("/register",Register);
router.post("/login",Login)

export default router;