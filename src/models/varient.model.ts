// import { DataTypes, Model, Optional } from "sequelize";
// import sequelize from "../config/dbConfig";

// export interface VarientAttributes {
//   id: number;
//   quantity: string;
//   price: string;
//   size_id: number;
//   colour_id: number;
//   created_at?: Date;
//   updated_at?: Date;
//   is_active?: boolean;
// }

// export interface VarientCreationAttributes
//   extends Optional<VarientAttributes, "id" | "created_at" | "updated_at"> {}

// export class Varient
//   extends Model<VarientAttributes, VarientCreationAttributes>
//   implements VarientAttributes
// {
//   id!: number;
//   quantity!: string;
//   price!: string;
//   size_id!: number;
//   colour_id!: number;
// }

// Varient.init(
//   {
//     id: {
//       type: DataTypes.INTEGER,
//       autoIncrement: true,
//       primaryKey: true,
//     },
//     quantity: {
//       type: DataTypes.STRING(50),
//       allowNull: true,
//     },
//     price: {
//       type: DataTypes.STRING(50),
//       allowNull: false,
//     },
//     size_id: {
//       type: DataTypes.INTEGER,
//       allowNull: false,
//       references: {
//         model: "sizes",
//         key: "id",
//       },
//       onDelete: "CASCADE",
//     },
//     colour_id: {
//       type: DataTypes.INTEGER,
//       allowNull: false,
//       references: {
//         model: "colours",
//         key: "id",
//       },
//       onDelete: "CASCADE",
//     },
//     is_active: {
//       type: DataTypes.BOOLEAN,
//       allowNull: false,
//       defaultValue: true,
//     },
//   },
//   {
//     tableName: "varients",
//     sequelize,
//     timestamps: true,
//     underscored: true,
//   }
// );

// export default Varient;
