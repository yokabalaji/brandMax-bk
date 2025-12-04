import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/dbConfig";
import User from "./user.model";
import Product from "./product.model";
import Size from "./sizes.model";

export interface CartAttributes {
  id: number;
  user_id: number;
  product_id: number;
  size_id: number;
  quantity: number;
  created_at?: Date;
  updated_at?: Date;
  is_active?: boolean;
}

export interface CartCreationAttributes
  extends Optional<CartAttributes, "id" | "created_at" | "updated_at"> {}

export class Cart
  extends Model<CartAttributes, CartCreationAttributes>
  implements CartAttributes
{
  id!: number;
  user_id!: number;
  product_id!: number;
  quantity!: number;
  size_id!: number;
}

Cart.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "users", key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    product_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: "products", key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    size_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: "sizes", key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0,
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: "carts",
    sequelize,
    timestamps: true,
    underscored: true,
  }
);

