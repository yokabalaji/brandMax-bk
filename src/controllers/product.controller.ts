import { Request, RequestHandler, Response } from "express";
import ProductService from "../services/product.service";
import { successResponse } from "../config/constants/success.response";
import { Category, Article, Colour, ProductSize, Size } from "../models";
import { Op, where } from "sequelize";

export const uploadProductExcel = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const filePath = req.file.path;

    const result: any = await new ProductService().importProductsFromExcel(
      filePath
    );

    successResponse(res, { message: "Excel imported successfully" });
  } catch (error: any) {
    res.status(500).json({
      message: "Failed to import Excel data",
      error: error.message,
    });
  }
};

export const getAllProduct: RequestHandler = async (req, res) => {
  try {
    const { search, page, limit } = req.query;
    const where: any = {};

    if (search) {
      where.product_name = { [Op.like]: `%${search}%` };
    }
      const { count:totalCount }: any = await new ProductService().list();
    const include = [
      { model: Category, as: "category", attributes: ["id", "name"] },
      { model: Article, as: "article", attributes: ["id", "name", "code"] },
      {
        model: Colour,
        as: "colour",
        attributes: ["id", "color", "color_code"],
      },
      {
        model: ProductSize,
        as: "productSizes",
        attributes: ["id", "quantity", "size_id"],
        include: [{ model: Size, as: "size", attributes: ["id", "size"] }],
      },
    ];

    const productService = new ProductService(include);

    const { rows }: any = await productService.list(
      where,
      Number(page),
      Number(limit)
    );

 
    successResponse(res, {
      message: "Fetched all products successfully",
      data: rows,
      count:totalCount,
    });
  } catch (error: any) {
    res.status(500).json({
      message: "Failed to fetch products",
      error: error.message,
    });
  }
};

export const getOneProduct: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const where: any = {};
    where.id = id;
    const include = [
      {
        model: Category,
        as: "category",
        attributes: ["id", "name"],
      },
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
      {
        model: ProductSize,
        as: "productSizes",
        attributes: ["id", "quantity", "size_id"],
        include: [
          {
            model: Size,
            as: "size",
            attributes: ["id", "size"],
          },
        ],
      },
    ];
    const productService = new ProductService(include);

    const { rows }: any = await productService.list(where);

    const productObject = rows[0] || null;

    successResponse(res, {
      message: "Fetched product successfully",
      data: productObject,
    });
  } catch (error: any) {
    res.status(500).json({
      message: "Failed to fetch product",
      error: error.message,
    });
  }
};

export const getOneProductWithSize: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const { size_id } = req.query;

    // const include = [
    //   { model: Category, as: "category", attributes: ["id", "name"] },
    //   { model: Article, as: "article", attributes: ["id", "name", "code"] },
    //   {
    //     model: Colour,
    //     as: "colour",
    //     attributes: ["id", "color", "color_code"],
    //   },
    //   {
    //     model: ProductSize,
    //     as: "productSizes",
    //     attributes: ["id", "quantity", "size_id"],
    //     include: [{ model: Size, as: "size", attributes: ["id", "size"] }],
    //   },
    // ];

    // const productService = new ProductService(include);
    // const { rows }: any = await productService.list({ id });
    // let productObject = rows[0] || null;

    // if (!productObject) {
    //   return res.status(404).json({ message: "Product not found" });
    // }

    // const sizeId = Number(size_id);

    // if (sizeId) {
    //   const matchedSize = productObject.productSizes.find(
    //     (ps: any) => ps.size_id == sizeId
    //   );

    //   delete productObject.dataValues.productSizes;

    //   if (matchedSize) {
    //     productObject = {
    //       ...productObject.toJSON(),
    //       size_id: matchedSize.size_id,
    //       quantity: matchedSize.quantity,
    //       size: matchedSize.size,
    //     };
    //   }
    // }
  const product = await new ProductService().fetchProductWithSize(Number(id), Number(size_id));

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    return successResponse(res, {
      message: "Fetched product successfully",
      data: product,
    });
  } catch (error: any) {
    res.status(500).json({
      message: "Failed to fetch product",
      error: error.message,
    });
  }
};
