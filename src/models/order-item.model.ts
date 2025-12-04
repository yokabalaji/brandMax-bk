import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/dbConfig";

export interface OrderItemsAttributes {
  id: number;
  order_id: number;
  product_id: number;
  size_id: number;
  quantity: number;
  price: number;
  created_at?: Date;
  updated_at?: Date;
  is_active?: boolean;
}

export interface OrderItemsCreationAttributes
  extends Optional<OrderItemsAttributes, "id" | "created_at" | "updated_at"> {}

export class OrderItems
  extends Model<OrderItemsAttributes, OrderItemsCreationAttributes>
  implements OrderItemsAttributes
{
  id!: number;
  order_id!: number;
  product_id!: number;
  address_id!: number;
  price!: number;
  quantity!: number;
  size_id!: number;
}

// OrderItems.init(
//   {
//     id: {
//       type: DataTypes.INTEGER,
//       autoIncrement: true,
//       primaryKey: true,
//     },
//     order_id: {
//       type: DataTypes.INTEGER,
//       allowNull: false,
//       references: { model: "users", key: "id" },
//       onDelete: "CASCADE",
//       onUpdate: "CASCADE",
//     },
//     product_id: {
//       type: DataTypes.INTEGER,
//       allowNull: true,
//       references: { model: "products", key: "id" },
//       onDelete: "CASCADE",
//       onUpdate: "CASCADE",
//     },
//     price: {
//       type: DataTypes.INTEGER,
//       allowNull: false,
//       defaultValue: 0,
//     },
//     size_id: {
//       type: DataTypes.INTEGER,
//       allowNull: true,
//       references: { model: "sizes", key: "id" },
//       onDelete: "CASCADE",
//       onUpdate: "CASCADE",
//     },
//     quantity: {
//       type: DataTypes.INTEGER,
//       allowNull: true,
//       defaultValue: 0,
//     },
//     is_active: {
//       type: DataTypes.BOOLEAN,
//       allowNull: false,
//       defaultValue: true,
//     },
//   },
//   {
//     tableName: "order_itmes",
//     sequelize,
//     timestamps: true,
//     underscored: true,
//   }
// );

OrderItems.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

    order_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "orders", key: "id" },
    },

    product_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "products", key: "id" },
    },

    size_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: "sizes", key: "id" },
    },

    quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },

    price: { type: DataTypes.INTEGER, allowNull: false }, // snapshot price

    is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
  },
  { tableName: "order_items", sequelize, underscored: true, timestamps: true }
);
