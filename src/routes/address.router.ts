import { Router } from "express";
import {
  addAddress,
  deleteAddress,
  getAddress,
  getAllAddress,
  updateAddress,
} from "../controllers/address.controller";
import { authenticateToken } from "../middlewares/auth.middleware";

const addressRouter = Router();

/**
 * @swagger
 * /addresses:
 *   post:
 *     summary: Add a new address
 *     tags: [Address]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - phone
 *               - address
 *               - city
 *               - pincode
 *               - state
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               phone:
 *                 type: string
 *                 example: "9876543210"
 *               address:
 *                 type: string
 *                 example: "123 Main Street"
 *               city:
 *                 type: string
 *                 example: Chennai
 *               pincode:
 *                 type: string
 *                 example: "600001"
 *               state:
 *                 type: string
 *                 example: Tamil Nadu
 *     responses:
 *       200:
 *         description: Address added successfully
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
 *                   example: Address Added Successfully
 *       400:
 *         description: Invalid data provided
 *       500:
 *         description: Internal Server Error
 */

addressRouter.post("/",authenticateToken, addAddress);

/**
 * @swagger
 * /addresses/{id}:
 *   put:
 *     summary: Update an existing address
 *     tags: [Address]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: number
 *         description: ID of the address to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               phone:
 *                 type: string
 *                 example: "9876543210"
 *               address:
 *                 type: string
 *                 example: "123 Main Street"
 *               city:
 *                 type: string
 *                 example: Chennai
 *               pincode:
 *                 type: string
 *                 example: "600001"
 *               state:
 *                 type: string
 *                 example: Tamil Nadu
 *     responses:
 *       200:
 *         description: Address updated successfully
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
 *                   example: Address Updated Successfully
 *       404:
 *         description: Address not found
 *       500:
 *         description: Internal Server Error
 */

addressRouter.put("/:id",authenticateToken, updateAddress);

/**
 * @swagger
 * /addresses/{id}:
 *   delete:
 *     summary: Delete user address
 *     description: Deletes a specific address by its ID.
 *     tags:
 *       - Address
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The unique ID of the address to delete
 *     responses:
 *       200:
 *         description: Address deleted successfully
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
 *                   example: "Address Deleted Successfully"
 *       404:
 *         description: Address not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                   example: "Address not found"
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Failed to delete address
 */

addressRouter.delete("/:id",authenticateToken, deleteAddress);

/**
 * @swagger
 * /addresses/{id}:
 *   get:
 *     summary: Get address by ID
 *     tags: [Address]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Address ID
 *     responses:
 *       200:
 *         description: Address fetched successfully
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Address fetched Successfully
 *               data:
 *                 id: 1
 *                 name: "Home"
 *                 user_id: 10
 *                 phone: "9876543210"
 *                 address: "123 Main Street"
 *                 city: "Chennai"
 *                 pincode: "600001"
 *                 state: "Tamil Nadu"
 *                 created_at: "2025-11-25T10:20:30Z"
 *                 updated_at: "2025-11-26T11:20:30Z"
 *       404:
 *         description: Address not found
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Address not found
 *       500:
 *         description: Server Error
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Failed to fetch address
 *               error: "Internal server error"
 */
addressRouter.get("/:id",authenticateToken, getAddress);

/**
 * @swagger
 * /addresses:
 *   get:
 *     summary: Get all saved addresses of the authenticated user
 *     tags:
 *       - Address
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Address fetched successfully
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
 *                   example: Address fetched Successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: number
 *                         example: 1
 *                       user_id:
 *                         type: number
 *                         example: 10
 *                       address:
 *                         type: string
 *                         example: "123 Main Street"
 *                       city:
 *                         type: string
 *                         example: "Chennai"
 *                       pincode:
 *                         type: string
 *                         example: "600028"
 *       400:
 *         description: Missing user ID in token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: User ID missing from token
 *       404:
 *         description: No addresses found for the user
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Address not found
 *       500:
 *         description: Server error while fetching addresses
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Failed to Fetch address
 */

addressRouter.get("/", authenticateToken, getAllAddress);

export default addressRouter;
