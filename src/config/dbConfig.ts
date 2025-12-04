import { Sequelize } from "sequelize";

const sequelize = new Sequelize(
  "brandnexamaxco_brand_max",
  "brandnexamaxco_brandmax_user",
  "brandmax4324",
  {
    host: "brandmax.co.in",
    dialect: "mysql",
    logging: true,
  }
);

export default sequelize;
