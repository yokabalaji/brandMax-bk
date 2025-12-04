import {
  Article,
  Category,
  Colour,
  Product,
  ProductSize,
  Size,
} from "../models";
import DataService from "../utils/data.service";
import ExcelJS from "exceljs";
import CategoryService from "./category.service";
import ArticleService from "./article.service";
import SizeService from "./size.service";
import ColourService from "./color.service";
import ProductSizeService from "./product-size.service";
import { Includeable } from "sequelize";

interface ExcelRow {
  product_name: string;
  product_subtitle: string;
  product_price: number;
  product_mrp: number;
  product_margin: number;
  category_id: number;
  article_id: number;
  varient_id: number;
  product_model: string;
  sort_order: number;
  keywords: string;
}

// class ProductService extends DataService<Product> {
//   constructor(include: Includeable[] = []) {
//     super(
//       Product,
//       include.length
//         ? include
//         : [{ model: Category }, { model: Article }, { model: Colour }]
//     );
//   }
class ProductService extends DataService<Product> {
  constructor(include: Includeable[] = []) {
    super(
      Product,
      include.length
        ? include
        : [
            { model: Category, as: "category" },
            { model: Article, as: "article" },
            { model: Colour, as: "colour" },
          ]
    );
  }

  async fetchProductWithSize(productId: number, sizeId?: number) {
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
    const { rows }: any = await productService.list({ id: productId });

    let product = rows[0] || null;

    if (!product) return null;

    if (sizeId) {
      const matchedSize = product.productSizes.find(
        (ps: any) => ps.size_id == sizeId
      );

      delete product.dataValues.productSizes;

      if (matchedSize) {
        product = {
          ...product.toJSON(),
          size_id: matchedSize.size_id,
          quantity: matchedSize.quantity,
          size: matchedSize.size,
        };
      }
    }

    return product;
  }

  // async importProductsFromExcel(filePath: string) {
  //   const workbook = new ExcelJS.Workbook();
  //   await workbook.xlsx.readFile(filePath);

  //   const sheet = workbook.getWorksheet(1);
  //   if (!sheet) throw new Error("Excel sheet not found!");

  //   const headerRow = sheet.getRow(1);

  //   // Safe array conversion (fixes TS errors)
  //   const rawHeaders = Array.isArray(headerRow.values)
  //     ? headerRow.values
  //     : Object.values(headerRow.values || {});

  //   const headers: any = rawHeaders
  //     .filter((v) => v != null && v !== "")
  //     .map((h) => h?.toString().trim());

  //   console.log("Headers:", headers);

  //   const sizeHeaders = headers.slice(2);

  //   // Insert sizes
  //   for (const size of sizeHeaders) {
  //     const sizeName = String(size).trim();
  //     const sizeExist = await new SizeService().get({ size: sizeName });

  //     if (!sizeExist) {
  //       await new SizeService().create({ size: sizeName });
  //       console.log(`✔ Size created: ${sizeName}`);
  //     }
  //   }

  //   let insertedCount = 0;

  //   // Loop rows safely
  //   for (let rowNumber = 2; rowNumber <= sheet.rowCount; rowNumber++) {
  //     const row = sheet.getRow(rowNumber);

  //     // Convert row values safely
  //     const rawRowValues = Array.isArray(row.values)
  //       ? row.values
  //       : Object.values(row.values || {});

  //     if (!rawRowValues.some((v) => v)) continue;

  //     const rowData: any = {};

  //     headers.forEach((header: any, index: any) => {
  //       const cell: any = row.getCell(index + 1).value;

  //       // Universal safe value extraction
  //       if (typeof cell === "object" && cell !== null) {
  //         rowData[header] =
  //           cell?.text ||
  //           cell?.result ||
  //           cell?.richText?.map((t: any) => t.text).join("") ||
  //           "";
  //       } else {
  //         rowData[header] = cell ?? "";
  //       }
  //     });

  //     console.log("ROW DATA:", rowData);

  //     // Create product metadata
  //     const name = rowData["Row Labels"];
  //     if (!name) continue;
  //     let product: any = await new ProductService().get(name);
  //     const data: any = {};
  //     if (!product) {
  //       const parts = name.split(" ");

  //       // CATEGORY
  //       if (parts[0]) {
  //         let existing = await new CategoryService().get({ code: parts[0] });
  //         if (!existing) {
  //           existing = await new CategoryService().create({
  //             name: parts[0],
  //             code: parts[0],
  //           });
  //         }
  //         data.category_id = existing?.id;
  //       }

  //       // ARTICLE
  //       if (parts[1]) {
  //         let existing = await new ArticleService().get({ code: parts[1] });
  //         if (!existing) {
  //           existing = await new ArticleService().create({
  //             name: parts.slice(2).join(" "),
  //             code: parts[1],
  //           });
  //         }
  //         data.article_id = existing?.id;
  //       }

  //       // COLOR
  //       if (parts[3]) {
  //         let existing = await new ColourService().get({ color: parts[3] });
  //         if (!existing) {
  //           existing = await new ColourService().create({
  //             color_code: parts[3],
  //             color: parts[3],
  //           });
  //         }
  //         data.colour_id = existing?.id;
  //       }

  //       data.product_name = name;
  //       data.product_subtitle = name;

  //       product = await new ProductService().create(data);

  //       for (const key of sizeHeaders) {
  //         const qty: any = Number(rowData[key]) || 0;
  //         if (!qty) continue;

  //         const sizeRecord = await new SizeService().get({ size: String(key) });

  //         await new ProductSizeService().create({
  //           product_id: product?.id,
  //           size_id: sizeRecord?.id,
  //           quantity: qty,
  //         });
  //       }
  //     } else {
  //       for (const key of sizeHeaders) {
  //         const qty: any = Number(rowData[key]) || 0;
  //         if (!qty) continue;

  //         const sizeRecord = await new SizeService().get({ size: String(key) });

  //         await new ProductSizeService().update(
  //           { product_id: product?.id, size_id: sizeRecord?.id },
  //           {
  //             quantity: +qty,
  //           }
  //         );
  //       }
  //     }
  //     // Insert size stock

  //     insertedCount++;
  //   }

  //   return { inserted: insertedCount };
  // }
  async importProductsFromExcel(filePath: string) {
    const result = {
      inserted: 0,
      updated: 0,
      skipped: 0,
      errors: [] as Array<{ row?: number; name?: string; error: string }>,
    };

    try {
      const workbook = new ExcelJS.Workbook();

      try {
        await workbook.xlsx.readFile(filePath);
      } catch (err: any) {
        console.error(
          "[IMPORT] failed to read excel file:",
          err?.message || err
        );
        throw err;
      }

      const sheet = workbook.getWorksheet(1);
      if (!sheet) throw new Error("Excel sheet not found (worksheet index 1).");

      const headerRow = sheet.getRow(1);
      const rawHeaders = Array.isArray(headerRow.values)
        ? headerRow.values
        : Object.values(headerRow.values || {});

      const headers: string[] = rawHeaders
        .filter((v) => v != null && v !== "")
        .map((h) => String(h).trim());

      const sizeHeaders = headers.slice(2);
      for (const size of sizeHeaders) {
        const sizeName = String(size).trim();
        try {
          const sizeExist = await new SizeService().get({ size: sizeName });
          if (!sizeExist) {
            await new SizeService().create({ size: sizeName });
          }
        } catch (err: any) {
          result.errors.push({
            error: `Size create failed "${sizeName}": ${err?.message || err}`,
          });
        }
      }

      for (let rowNumber = 2; rowNumber <= sheet.rowCount; rowNumber++) {
        const rowStartTime = Date.now();
        try {
          const row = sheet.getRow(rowNumber);

          const rawRowValues = Array.isArray(row.values)
            ? row.values
            : Object.values(row.values || {});
          if (!rawRowValues.some((v) => v)) {
            result.skipped++;
            continue;
          }

          const rowData: Record<string, any> = {};
          headers.forEach((header, index) => {
            const cell: any = row.getCell(index + 1).value;

            if (cell && typeof cell === "object") {
              rowData[header] =
                cell.text ??
                cell.result ??
                (Array.isArray(cell.richText)
                  ? cell.richText.map((t: any) => t.text).join("")
                  : undefined) ??
                (cell.toString ? cell.toString() : "");
            } else {
              rowData[header] = cell ?? "";
            }
          });

          // main row processing
          const name: string = rowData["Row Labels"];
          if (!name) {
            result.skipped++;
            continue;
          }

          let product: any;
          try {
            product = await new ProductService().get({ product_name: name });
          } catch (err: any) {
            result.errors.push({
              row: rowNumber,
              name,
              error: `Product lookup failed: ${err?.message || err}`,
            });
            continue;
          }

          if (!product) {
            // CREATE PRODUCT
            const parts = name.split(" ");
            const data: any = {};

            // category
            if (parts[0]) {
              try {
                let existing = await new CategoryService().get({
                  code: parts[0],
                });
                if (!existing) {
                  existing = await new CategoryService().create({
                    name: parts[0],
                    code: parts[0],
                  });
                }
                data.category_id = existing?.id;
              } catch (err: any) {
                result.errors.push({
                  row: rowNumber,
                  name,
                  error: `Category error: ${err?.message || err}`,
                });
              }
            }

            // article
            if (parts[1]) {
              try {
                let existing = await new ArticleService().get({
                  code: parts[1],
                });
                if (!existing) {
                  existing = await new ArticleService().create({
                    name: parts.slice(2).join(" "),
                    code: parts[1],
                  });
                }
                data.article_id = existing?.id;
              } catch (err: any) {
                result.errors.push({
                  row: rowNumber,
                  name,
                  error: `Article error: ${err?.message || err}`,
                });
              }
            }

            // colour
            if (parts[3]) {
              try {
                let existing = await new ColourService().get({
                  color: parts[3],
                });
                if (!existing) {
                  existing = await new ColourService().create({
                    color_code: parts[3],
                    color: parts[3],
                  });
                }
                data.colour_id = existing?.id;
              } catch (err: any) {
                result.errors.push({
                  row: rowNumber,
                  name,
                  error: `Colour error: ${err?.message || err}`,
                });
              }
            }

            data.product_name = name;
            data.product_subtitle = name;

            try {
              product = await new ProductService().create(data);
              result.inserted++;
            } catch (err: any) {
              result.errors.push({
                row: rowNumber,
                name,
                error: `Product create failed: ${err?.message || err}`,
              });
              continue;
            }

            // create initial size stocks for newly created product
            for (const key of sizeHeaders) {
              try {
                const qty = Number(rowData[key]) || 0;
                if (!qty) continue;

                const sizeRecord = await new SizeService().get({
                  size: String(key),
                });
                if (!sizeRecord) {
                  continue;
                }

                await new ProductSizeService().create({
                  product_id: product.id,
                  size_id: sizeRecord.id,
                  quantity: qty,
                });
              } catch (err: any) {
                result.errors.push({
                  row: rowNumber,
                  name,
                  error: `ProductSize create failed for ${key}: ${
                    err?.message || err
                  }`,
                });
              }
            }
          } else {
            for (const key of sizeHeaders) {
              try {
                const qty = Number(rowData[key]) || 0;
                if (!qty) continue;

                const sizeRecord = await new SizeService().get({
                  size: String(key),
                });
                if (!sizeRecord) {
                  continue;
                }

                const existingProductSize = await new ProductSizeService().get({
                  product_id: product.id,
                  size_id: sizeRecord.id,
                });

                if (existingProductSize) {
                  const newQty =
                    (Number(existingProductSize.quantity) || 0) + qty;
                  await new ProductSizeService().update(
                    { product_id: product.id, size_id: sizeRecord.id },
                    { quantity: newQty }
                  );
                  result.updated++;
                } else {
                  await new ProductSizeService().create({
                    product_id: product.id,
                    size_id: sizeRecord.id,
                    quantity: qty,
                  });
                  result.updated++;
                }
              } catch (err: any) {
                result.errors.push({
                  row: rowNumber,
                  name,
                  error: `ProductSize update/create failed for ${key}: ${
                    err?.message || err
                  }`,
                });
              }
            }
          }

          const rowDuration = Date.now() - rowStartTime;
        } catch (err: any) {
          result.errors.push({
            row: rowNumber,
            error: `Unexpected: ${err?.message || err}`,
          });
        }
      }

      return result;
    } catch (err: any) {
      console.error("[IMPORT] fatal error:", err?.message || err, err?.stack);
      throw err;
    }
  }
}
export default ProductService;
