// import { Sequelize } from "sequelize";

// const sequelize = new Sequelize(
//   "brandnexamaxco_brand_max",
//   "brandnexamaxco_brandmax_user",
//   "brandmax4324",
//   {
//     host: "brandmax.co.in",
//     dialect: "mysql",
//     logging: true,
//   }
// );

// export default sequelize;

import { Sequelize, Dialect } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME as string,
  process.env.DB_USER_NAME as string,
  process.env.DB_PASSWORD as string,
  {
    host: process.env.DB_HOST as string,
    dialect: process.env.DB_DIALECT as Dialect,
    logging: true,
  }
);

export default sequelize;
