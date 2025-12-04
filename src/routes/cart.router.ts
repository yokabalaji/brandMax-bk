import { Router } from "express";
import { addCartProduct, getCartProduct, removeCartProduct, updateCartProduct } from "../controllers/cart.controller";
import { authenticateToken } from "../middlewares/auth.middleware";

const cartRouter = Router();

/**
 * @swagger
 * /cart:
 *   post:
 *     summary: Add a product to cart
 *     tags:
 *       - Cart
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - product_id
 *               - size_id
 *               - quantity
 *             properties:
 *               product_id:
 *                 type: string
 *                 example: "12"
 *               size_id:
 *                 type: string
 *                 example: "4"
 *               quantity:
 *                 type: number
 *                 example: 2
 *     responses:
 *       201:
 *         description: Product added to cart successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Cart Added Successfully
 *                 data:
 *                   type: object
 *       500:
 *         description: Failed to add product to cart
 */

cartRouter.post("/",authenticateToken,addCartProduct);

/**
 * @swagger
 * /cart/:
 *   get:
 *     summary: Get cart items for a user
 *     tags:
 *       - Cart
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         required: false
 *         schema:
 *           type: integer
 *           example: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           example: 10
 *         description: Number of records per page
 *     responses:
 *       200:
 *         description: Cart fetched successfully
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
 *                   example: Cart fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 5
 *                       product_id:
 *                         type: integer
 *                         example: 10
 *                       quantity:
 *                         type: integer
 *                         example: 2
 *                       size:
 *                         type: object
 *                         example:
 *                           id: 3
 *                           size: "03X05"
 *                       product:
 *                         type: object
 *                         example:
 *                           id: 10
 *                           product_name: "Shoes"
 *                           product_price: 1299
 *                           product_image: "image.jpg"
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     page:
 *                       type: integer
 *                       example: 1
 *                     limit:
 *                       type: integer
 *                       example: 10
 *                     total:
 *                       type: integer
 *                       example: 50
 *       400:
 *         description: User ID missing
 *       500:
 *         description: Server error
 */

cartRouter.get("/",authenticateToken,getCartProduct);


/**
 * @swagger
 *  /cart/{id}:
 *   delete:
 *     summary: Remove product from cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The cart record ID
 *         schema:
 *           type: integer
 *           example: 12
 *       - in: query
 *         name: product_id
 *         required: true
 *         description: Product ID related to the cart item
 *         schema:
 *           type: integer
 *           example: 50
 *       - in: query
 *         name: size_id
 *         required: true
 *         description: Size ID of the product in cart
 *         schema:
 *           type: integer
 *           example: 3
 *
 *     responses:
 *       200:
 *         description: Cart item deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Cart Deleted successfully
 *
 *       400:
 *         description: Invalid or missing query parameters
 *       404:
 *         description: Cart item not found
 *       500:
 *         description: Server Error
 */

cartRouter.delete("/:id",authenticateToken,removeCartProduct);

/**
 * @swagger
 * /cart/{id}:
 *   put:
 *     summary: Update cart item quantity
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Cart record ID
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - product_id
 *               - size_id
 *               - quantity
 *             properties:
 *               product_id:
 *                 type: integer
 *                 example: 50
 *               size_id:
 *                 type: integer
 *                 example: 3
 *               quantity:
 *                 type: integer
 *                 example: 2
 *
 *     responses:
 *       200:
 *         description: Cart updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Cart updated successfully
 *       400:
 *         description: Missing fields or invalid quantity
 *       404:
 *         description: Product or cart item not found
 *       500:
 *         description: Server error
 */


cartRouter.put("/:id",authenticateToken,updateCartProduct);



export default cartRouter;
