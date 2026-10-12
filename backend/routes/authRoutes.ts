import { Router } from 'express';
import {
  Login,
  Register,
  VerifyOtp,
  ForgotPassword,
  ResetPassword,
  ResendOtp,
} from '../services/auth/auth';
import { Middleware } from '../middleware';
const router = Router();

// Login and Register auth route
router.post('/register', Register);
router.post('/login', Login);
// Password,Otp,Resend route
router.post('/forget-password', ForgotPassword);
router.post('/verify-otp', VerifyOtp);
router.post('/resend-otp', ResendOtp);
router.patch('/rest-password', ResetPassword);

export default router;
