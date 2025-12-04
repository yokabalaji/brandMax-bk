import { createUser } from "../controllers/user.controller";

import { Router } from "express";

const userRouter = Router();
/**
 * @swagger
 * /users:
 *   post:
 *     summary: Create a new user
 *     description: Create a new user with the provided details.
 *     tags:
 *       - User
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - phone
 *               - email
 *               - address
 *               - city
 *               - pincode
 *               - state
 *               - code
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               phone:
 *                 type: string
 *                 example: "9876543210"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john@example.com
 *               address:
 *                 type: string
 *                 example: 123 Main Street
 *               city:
 *                 type: string
 *                 example: Chennai
 *               pincode:
 *                 type: string
 *                 example: "600001"
 *               state:
 *                 type: string
 *                 example: Tamil Nadu
 *               code:
 *                 type: number
 *                 example: 1234
 *               is_active:
 *                 type: number
 *                 example: 1
 *     responses:
 *       201:
 *         description: User created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User created successfully
 *                 data:
 *                   type: object
 *       500:
 *         description: Error creating user
 */
userRouter.post("/", createUser);

export default userRouter;
