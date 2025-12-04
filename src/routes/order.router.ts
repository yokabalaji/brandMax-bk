import { Router } from "express";
import { addOrder, getOrder } from "../controllers/order.controller";
import { authenticateToken } from "../middlewares/auth.middleware";

const orderRouter = Router();
/**
 * @swagger
 * /orders:
 *   post:
 *     summary: Create a new order
 *     tags: [Order]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - total_amount
 *               - address_id
 *               - payment_method
 *               - product
 *             properties:
 *               total_amount:
 *                 type: number
 *                 example: 3500
 *               address_id:
 *                 type: integer
 *                 example: 3
 *               payment_method:
 *                 type: string
 *                 enum: [COD, ONLINE, UPI, CARD]
 *                 example: COD
 *               product:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - product_id
 *                     - size_id
 *                     - quantity
 *                   properties:
 *                     product_id:
 *                       type: integer
 *                       example: 10
 *                     size_id:
 *                       type: integer
 *                       example: 2
 *                     quantity:
 *                       type: integer
 *                       example: 1
 *
 *     responses:
 *       200:
 *         description: Order placed successfully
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
 *                   example: "Order placed successfully"
 *                 data:
 *                   type: object
 *                   properties:
 *                     order_id:
 *                       type: integer
 *                       example: 55
 *                     items:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           product_id:
 *                             type: integer
 *                             example: 10
 *                           size_id:
 *                             type: integer
 *                             example: 2
 *                           quantity:
 *                             type: integer
 *                             example: 1
 *       400:
 *         description: Bad request or invalid stock
 *       401:
 *         description: Unauthorized - Token missing or invalid
 *       500:
 *         description: Server error
 */

orderRouter.post("/", authenticateToken, addOrder);

/**
 * @swagger
 * /orders:
 *   get:
 *     summary: Get all orders for logged-in user
 *     tags: [Order]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         required: false
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of records per page
 *     responses:
 *       200:
 *         description: Orders fetched successfully.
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
 *                   example: Get Order Successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 101
 *                       user_id:
 *                         type: integer
 *                         example: 1
 *                       address_id:
 *                         type: integer
 *                         example: 3
 *                       total_amount:
 *                         type: number
 *                         example: 1599
 *                       payment_method:
 *                         type: string
 *                         enum: [cod, online]
 *                         example: cod
 *                       order_status:
 *                         type: string
 *                         enum: [pending, processing, delivered, cancelled]
 *                         example: pending
 *                       created_at:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-01-10T12:05:32.000Z"
 *                       updated_at:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-01-10T12:10:10.000Z"
 *       401:
 *         description: Unauthorized - Token missing or invalid.
 *       500:
 *         description: Server error.
 */

orderRouter.get("/", authenticateToken, getOrder);

export default orderRouter;
