import { Router } from "express";
import {
  createTax,
  getAllTax,
  getTaxById,
  updateTax,
  deleteTax,
} from "../controllers/tax.controller";
import { authenticateToken } from "../middlewares/auth.middleware";

const taxRouter = Router();
/**
 * @swagger
 * tags:
 *   name: Tax
 *   description: Tax Management APIs
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Tax:
 *       type: object
 *       properties:
 *         id:
 *           type: number
 *           example: 1
 *         tax:
 *           type: string
 *           example: GST
 *         percentage:
 *           type: string
 *           example: "18"
 *         is_active:
 *           type: boolean
 *           example: true
 *         created_at:
 *           type: string
 *           format: date-time
 *           example: "2025-01-25T10:05:32.000Z"
 *         updated_at:
 *           type: string
 *           format: date-time
 *           example: "2025-01-25T11:05:32.000Z"
 */

/**
 * @swagger
 * /tax:
 *   post:
 *     summary: Create a new tax
 *     tags: [Tax]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - tax
 *               - percentage
 *             properties:
 *               tax:
 *                 type: string
 *                 example: VAT
 *               percentage:
 *                 type: string
 *                 example: "18"
 *               is_active:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Tax created successfully.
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
 *                   example: Create Tax Successfully
 *                 data:
 *                   $ref: '#/components/schemas/Tax'
 *       500:
 *         description: Server error.
 */
taxRouter.post("/",authenticateToken, createTax);

/**
 * @swagger
 * /tax:
 *   get:
 *     summary: Get all taxes
 *     tags: [Tax]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Fetch all tax records successfully.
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
 *                   example: All Taxes Fetched Successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Tax'
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error.
 */
taxRouter.get("/",authenticateToken, getAllTax);

/**
 * @swagger
 * /tax/{id}:
 *   get:
 *     summary: Get tax by ID
 *     tags: [Tax]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tax fetched successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Tax'
 *       404:
 *         description: Tax not found
 *       500:
 *         description: Server error.
 */

taxRouter.get("/:id",authenticateToken, getTaxById);

/**
 * @swagger
 * /tax/{id}:
 *   put:
 *     summary: Update tax by ID
 *     tags: [Tax]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               tax:
 *                 type: string
 *                 example: Updated GST
 *               percentage:
 *                 type: string
 *                 example: "20"
 *               is_active:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       200:
 *         description: Tax updated successfully.
 *       404:
 *         description: Tax not found.
 *       500:
 *         description: Server error.
 */
taxRouter.put("/:id",authenticateToken, updateTax);

/**
 * @swagger
 * /tax/{id}:
 *   delete:
 *     summary: Delete tax by ID
 *     tags: [Tax]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tax deleted successfully.
 *       404:
 *         description: Tax not found.
 *       500:
 *         description: Server error.
 */
taxRouter.delete("/:id",authenticateToken, deleteTax);

export default taxRouter;
