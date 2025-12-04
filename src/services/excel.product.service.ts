// import ExcelJS from "exceljs";
// import ProductService from "./product.service";

// interface ExcelRow {
//   product_name: string;
//   product_subtitle: string;
//   product_price: number;
//   product_mrp: number;
//   product_margin: number;
//   category_id: number;
//   article_id: number;
//   varient_id: number;
//   product_model: string;
//   sort_order: number;
//   keywords: string;
// }

// export const importProductsFromExcel = async (filePath: string) => {
//   const workbook = new ExcelJS.Workbook();
//   await workbook.xlsx.readFile(filePath);

//   const sheet = workbook.getWorksheet(1); // first sheet

//   if (!sheet) throw new Error("Excel Sheet not found!");

//   let insertedCount = 0;

//   // Skip header row → row 1
//   sheet.eachRow(async (row, rowNumber) => {
//     if (rowNumber === 1) return;

//     const data: ExcelRow = {
//       product_name: row.getCell(1).value?.toString() || "",
//       product_subtitle: row.getCell(2).value?.toString() || "",
//       product_price: Number(row.getCell(3).value) || 0,
//       product_mrp: Number(row.getCell(4).value) || 0,
//       product_margin: Number(row.getCell(5).value) || 0,
//       category_id: Number(row.getCell(6).value) || 0,
//       article_id: Number(row.getCell(7).value) || 0,
//       varient_id: Number(row.getCell(8).value) || 0,
//       product_model: row.getCell(9).value?.toString() || "",
//       sort_order: Number(row.getCell(10).value) || 0,
//       keywords: row.getCell(11).value?.toString() || "",
//     };

//     await new ProductService().create(data);
//     insertedCount++;
//   });

//   return { inserted: insertedCount };
// };
