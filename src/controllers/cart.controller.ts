import CartService from "../services/cart.service";
import { Request, RequestHandler, Response } from "express";
import { successResponse } from "../config/constants/success.response";
import { Product, Article, Colour, Size, User } from "../models";
import ProductService from "../services/product.service";
import TaxService from "../services/tax.service";

export const addCartProduct: RequestHandler = async (
  req: Request,
  res: Response
) => {
  try {
    const user_id = req.user_id;
    const { product_id, size_id, quantity } = req.body;
    const cartService = new CartService();
    const product = await new ProductService().fetchProductWithSize(
      Number(product_id),
      Number(size_id)
    );
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    const availableQuantity = await product?.quantity;
    if (availableQuantity < quantity) {
      return res.status(404).json({ success: false, message: "Out of Stock" });
    }
    const addCart = await cartService.create({
      product_id,
      size_id,
      user_id,
      quantity,
    });
    successResponse(res, { message: "Cart Added Successfully" });
  } catch (err: any) {
    res
      .status(500)
      .json({ success: false, message: "Error Add the Cart", err });
  }
};

export const updateCartProduct: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const user_id = req.user_id;
    const { product_id, size_id, quantity } = req.body;

    if (!product_id || !size_id || !quantity || !user_id) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    const product = await new ProductService().fetchProductWithSize(
      Number(product_id),
      Number(size_id)
    );

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    const availableQuantity = Number(product.quantity);

    if (quantity > availableQuantity) {
      return res.status(400).json({ success: false, message: "Out of Stock" });
    }

    const cartService = new CartService();

    const updated = await cartService.update(
      { id, user_id, product_id, size_id },
      { quantity }
    );

    return successResponse(res, {
      message: "Cart updated successfully",
      data: updated,
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: "Failed to update cart",
      error: err.message,
    });
  }
};

export const getCartProduct: RequestHandler = async (req, res) => {
  try {
    const user_id = req.user_id;
    const { page, limit } = req.query;

    if (!user_id) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    const where: any = { user_id };

    const include = [
      {
        model: Product,
        as: "product",
        attributes: ["id", "product_name", "product_price", "product_image"],
        include: [
          {
            model: Article,
            as: "article",
            attributes: ["id", "name", "code"],
          },
          {
            model: Colour,
            as: "colour",
            attributes: ["id", "color", "color_code"],
          },
        ],
      },
      {
        model: Size,
        as: "size",
        attributes: ["id", "size"],
      },
      {
        model: User,
        as: "user",
        attributes: ["id", "name"],
      },
    ];

    const cartService = new CartService(include);

    const { rows, count }: any = await cartService.list(
      where,
      Number(page),
      Number(limit)
    );

    let total = 0;
    let total_quantity = 0;

    for (const item of rows) {
      total += item?.product?.product_price * item.quantity;
      total_quantity += item.quantity;
    }
    const tax = await new TaxService().get({ tax: "GST" });

    return successResponse(res, {
      message: "Cart fetched successfully",
      data: rows,
      // pagination: {
      //   page: Number(page),
      //   limit: Number(limit),
      //   total: count,
      // },
      total_quantity,
      total_amount: total,
      count,
      tax: Number(tax?.percentage),
    });
  } catch (error: any) {
    return res.status(500).json({
      message: "Failed to fetch cart items",
      error: error.message,
    });
  }
};

export const removeCartProduct: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const user_id = req.user_id;
    const where: any = {};
    const include = [
      {
        model: Product,
        as: "product",
        attributes: ["id", "product_name", "product_price", "product_image"],
        include: [
          {
            model: Article,
            as: "article",
            attributes: ["id", "name", "code"],
          },
          {
            model: Colour,
            as: "colour",
            attributes: ["id", "color", "color_code"],
          },
        ],
      },
      {
        model: Size,
        as: "size",
        attributes: ["id", "size"],
      },
      {
        model: User,
        as: "user",
        attributes: ["id", "name"],
      },
    ];

    const cartService = new CartService(include);
    where.id = id;
    const existData = await cartService.get(where);
    if (!existData) {
      return res.status(400).json({
        success: false,
        message: "The Given Cart Id Not Found in cart items",
      });
    }
    const { product_id, size_id } = req.query;
    where.user_id = user_id;
    where.product_id = product_id;
    where.size_id = size_id;
    const removeCart: any = await new CartService().delete(where);
    if (removeCart instanceof Error) {
      return res.status(400).json({
        success: false,
        message: "The Given Cart Id Not Found in cart items",
      });
    }
    return successResponse(res, {
      message: "Cart Deleted successfully",
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: "The Given Cart Id Not Found in cart items",
      error: err.message,
    });
  }
};
