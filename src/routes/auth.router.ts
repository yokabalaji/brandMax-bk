import { Router } from "express";
import { loginUser, loginVerifyOtp } from "../controllers/auth.controller";

const authRouter = Router();

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login using email or phone number
 *     description: Generates and sends OTP to the provided email or phone number
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user
 *             properties:
 *               user:
 *                 type: string
 *                 example: "9876543210 or demo@gmail.com"
 *     responses:
 *       200:
 *         description: OTP sent successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: OTP sent successfully
 *                 data:
 *                   type: object
 *       400:
 *         description: Invalid email or phone number
 *       404:
 *         description: User not found
 *       500:
 *         description: Failed to update OTP
 */
authRouter.post("/login", loginUser);

/**
 * @swagger
 * /auth/verify:
 *   post:
 *     summary: Verify OTP for login
 *     description: Verifies the OTP for the provided email or phone and returns a JWT token on success
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user
 *               - otp
 *             properties:
 *               user:
 *                 type: string
 *                 example: "9876543210 or demo@gmail.com"
 *               otp:
 *                 type: number
 *                 example: 2345
 *     responses:
 *       200:
 *         description: OTP verified successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: OTP verified successfully
 *                 data:
 *                   type: string
 *                   example: JWT_TOKEN_STRING_HERE
 *       400:
 *         description: Invalid email, phone number, or OTP
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */
authRouter.post("/verify", loginVerifyOtp);

export default authRouter;
