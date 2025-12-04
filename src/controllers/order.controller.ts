import { Request, RequestHandler, Response } from "express";
import OrderService from "../services/order.service";
import OrderItemsService from "../services/order-items.service";
import ProductService from "../services/product.service";
import ProductSizeService from "../services/product-size.service";
import { successResponse } from "../config/constants/success.response";
import { CreateOrderRequest } from "../types/order.type";
import TaxService from "../services/tax.service";
import { where } from "sequelize";

// export const addOrder: RequestHandler = async (req: Request, res: Response) => {
//   const {
//     user_id,
//     total_amount,
//     address_id,
//     payment_method,
//     product,
//   } = req.body;
//   const orderData = {
//     user_id,
//     total_amount,
//     address_id,
//     payment_method: payment_method as PaymentMethod,
//   };

//   const createOrder = await new OrderService().create(orderData);

//   product.map(async (product: any) => {
//     const productData: any = await new ProductService().fetchProductWithSize(
//       product.product_id,
//       product.size_id
//     );

//     if (!productData) {
//       return res.status(404).json({ message: "Product not found" });
//     }
//     const availableQuantity = await productData?.quantity;
//     if (availableQuantity < product.quantity) {
//       return res.status(404).json({ success: false, message: "Out of Stock" });
//     }
//     const orderItemsData = {
//       product_id: product.product_id,
//       size_id: product.size_id,
//       order_id: createOrder?.id,
//       quantity: product.quantity,
//       price: productData?.product?.product_price,
//     };
//     const createOrderItems = await new OrderItemsService().create({
//       ...orderItemsData,
//     });
//     const productSizeUpdate = await new ProductSizeService().update(
//       { size_id: product.size_id, product_id: product.product_id },
//       { quantity: quantity - product.quantity }
//     );
//   });

//   return successResponse(res, {
//     message: "Fetched product successfully",
//     data: product,
//   });

// };

export const addOrder: RequestHandler = async (req: Request, res: Response) => {
  try {
    const {
      user_id,
      total_amount,
      address_id,
      payment_method,
      product,
    }: CreateOrderRequest = req.body;

    if (!product || !Array.isArray(product) || product.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "Product list required" });
    }

    const orderData = {
      user_id,
      total_amount,
      address_id,
      payment_method,
    };

    const createOrder = await new OrderService().create(orderData);

    if (!createOrder) {
      return res
        .status(500)
        .json({ success: false, message: "Order creation failed" });
    }

    // Loop through products sequentially
    for (const item of product) {
      const productDetails = await new ProductService().fetchProductWithSize(
        item.product_id,
        item.size_id
      );

      if (!productDetails) {
        return res
          .status(404)
          .json({ success: false, message: "Product not found" });
      }

      const availableQty = productDetails.quantity;
      if (availableQty < item.quantity) {
        return res
          .status(400)
          .json({ success: false, message: "Out of stock" });
      }

      await new OrderItemsService().create({
        order_id: createOrder.id,
        product_id: item.product_id,
        size_id: item.size_id,
        quantity: item.quantity,
        price: productDetails?.product_price,
      });

      // update stock
      await new ProductSizeService().update(
        { size_id: item.size_id, product_id: item.product_id },
        { quantity: availableQty - item.quantity }
      );
    }

    const tax = await new TaxService().get({ tax: "GST" });

    return successResponse(res, {
      message: "Order placed successfully",
      data: {
        order_id: createOrder.id,
        items: product,
      },
      tax: Number(tax?.percentage),
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: "Error while placing order",
      error: error.message,
    });
  }
};

export const getOrder: RequestHandler = async (req: Request, res: Response) => {
  try {
    const where: any = { user_id: req.user_id };
    const { page, limit } = req.query;

    const { rows: orders }: any = await new OrderService().list(
      where,
      Number(page),
      Number(limit)
    );

    if (!orders || orders.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "No orders found" });
    }

    const resultData: any[] = [];

    for (const order of orders) {
      const { rows: orderItems }: any = await new OrderItemsService().list({
        order_id: order.id,
      });

      resultData.push({
        ...order.dataValues,
        items: orderItems || [],
      });
    }
    const tax = await new TaxService().get({ tax: "GST" });

    successResponse(res, {
      message: "Get Order Successfully",
      data: resultData,
      tax: Number(tax?.percentage),
    });
  } catch (err: any) {
    res
      .status(500)
      .json({ success: false, message: "get Order Error", error: err.message });
  }
};
