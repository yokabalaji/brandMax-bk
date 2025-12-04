import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/dbConfig";
export interface ProductSizeAttributes {
  id: number;
  size_id: number;
  product_id: number;
  quantity:number;
  created_at?: Date;
  updated_at?: Date;
  is_active?: boolean;
}

export interface ProductSizeCreationAttributes
  extends Optional<ProductSizeAttributes, "id" | "created_at" | "updated_at"> {}

export class ProductSize
  extends Model<ProductSizeAttributes, ProductSizeCreationAttributes>
  implements ProductSizeAttributes
{
  id!: number;
  size_id!: number;
  product_id!: number;
  quantity!:number;
}

ProductSize.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    size_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "sizes",
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    product_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "products",
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: "productsizes",
    sequelize,
    timestamps: true,
    underscored: true,
  }
);
export default ProductSize;
