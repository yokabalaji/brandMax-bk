import { Router } from "express";
import { upload } from "../middlewares/upload";
import {
  getAllProduct,
  getOneProduct,
  getOneProductWithSize,
  uploadProductExcel,
} from "../controllers/product.controller";
const productRouter = Router();

/**
 * @swagger
 * /products/upload-excel:
 *   post:
 *     summary: Upload Excel file to import products
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Excel imported successfully
 *         content:
 *           application/json:
 *             example:
 *               message: "Excel imported successfully"
 *               insertedRows: 12
 *       400:
 *         description: No file uploaded
 *       500:
 *         description: Failed to import Excel data
 */
productRouter.post(
  "/upload-excel",
  upload.single("file"), // <input name="file">
  uploadProductExcel
);

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Get all products with pagination and search
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: search
 *         required: false
 *         schema:
 *           type: string
 *         description: Search products by name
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
 *         description: Items per page
 *     responses:
 *       200:
 *         description: Products fetched successfully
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
 *                   example: Fetched all products successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: number
 *                         example: 1
 *                       product_name:
 *                         type: string
 *                         example: BC 1325 BOYS SHOE
 *                       category:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: number
 *                             example: 1
 *                           name:
 *                             type: string
 *                             example: BC
 *                       article:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: number
 *                             example: 1
 *                           name:
 *                             type: string
 *                             example: Boys Shoe
 *                           code:
 *                             type: string
 *                             example: 1325
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Failed to fetch products
 *                 error:
 *                   type: string
 *                   example: Something went wrong
 */

productRouter.get("/", getAllProduct);

/**
 * @swagger
 * /products/size/{id}:
 *   get:
 *     summary: Get product details by ID
 *     description: Fetch a product by ID. If size_id is provided, only the matching size will be returned.
 *     tags:
 *       - Products
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Product ID
 *       - in: query
 *         name: size_id
 *         required: false
 *         schema:
 *           type: integer
 *         description: Optional filter to get a specific size detail
 *     responses:
 *       200:
 *         description: Product fetched successfully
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
 *                   example: "Fetched product successfully"
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                       example: 1
 *                     product_name:
 *                       type: string
 *                       example: "BC 1325 BOYS BLKWHT"
 *                     quantity:
 *                       type: integer
 *                       example: 16
 *                     size:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: integer
 *                           example: 1
 *                         size:
 *                           type: string
 *                           example: "01X05"
 *                     category:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: integer
 *                           example: 1
 *                         name:
 *                           type: string
 *                           example: "BC"
 *                     article:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: integer
 *                           example: 1
 *                         name:
 *                           type: string
 *                           example: "BOYS BLKWHT"
 *                         code:
 *                           type: string
 *                           example: "1325"
 *                     colour:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: integer
 *                           example: 1
 *                         color:
 *                           type: string
 *                           example: "BLKWHT"
 *                         color_code:
 *                           type: string
 *                           example: "BLKWHT"
 *       404:
 *         description: Product not found
 *       500:
 *         description: Failed to fetch product
 */

productRouter.get("/size/:id", getOneProductWithSize);


/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Get a single product by ID
 *     tags:
 *       - Products
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Product ID
 *         schema:
 *           type: string
 *           example: "1"
 *     responses:
 *       200:
 *         description: Product fetched successfully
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
 *                   example: Fetched product successfully
 *                 data:
 *                   type: object
 *       404:
 *         description: Product not found
 *       500:
 *         description: Failed to fetch product
 */


productRouter.get("/:id", getOneProduct);


export default productRouter;
