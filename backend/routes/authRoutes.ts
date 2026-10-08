import { Router } from 'express';
import { Login, Register, Rest_Otp } from '../services/auth/auth';
import { Middleware } from '../middleware';
const router = Router();

// auth route
router.post('/register', Register);
router.post('/login', Login);
router.patch('/password-change', Middleware);
router.post('/reset-otp', Rest_Otp);
export default router;
