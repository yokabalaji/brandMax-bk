import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/dbConfig";
import Category from "./category.model";
import Article from "./articles.model";
import Colour from "./colours.model";

export interface ProductAttributes {
  id: number;
  product_name: string;
  product_subtitle: string;
  product_image: Buffer | null;
  product_price?: number;
  product_mrp?: number;
  product_margin?: number;
  category_id: number;
  article_id: number;
  // varient_id: number;
  colour_id?: number;
  size_id?: number;
  // quantity?: number;
  product_model: string;
  sort_order: number;
  keywords: string;
  created_at?: Date;
  updated_at?: Date;
  is_active?: boolean;
}

export interface ProductCreationAttributes
  extends Optional<ProductAttributes, "id" | "created_at" | "updated_at"> {}

export class Product
  extends Model<ProductAttributes, ProductCreationAttributes>
  implements ProductAttributes
{
  id!: number;
  product_name!: string;
  product_subtitle!: string;
  product_image!: Buffer | null;
  product_price!: number;
  product_mrp!: number;
  product_margin!: number;
  category_id!: number;
  article_id!: number;
  // varient_id!: number;
  colour_id!: number;
  size_id!: number;
  // quantity!: number;
  product_model!: string;
  sort_order!: number;
  keywords!: string;
  created_at!: Date;
  updated_at!: Date;
  is_active!: boolean;
}

Product.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    product_name: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    product_subtitle: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    product_image: {
      type: DataTypes.BLOB("long"),
      allowNull: true,
    },
    product_price: {
      type: DataTypes.FLOAT(7, 2),
      allowNull: true,
    },
    product_mrp: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    product_margin: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    category_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Category,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    article_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Article,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    // varient_id: {
    //   type: DataTypes.INTEGER,
    //   allowNull: false,
    //   references: {
    //     model: "varients",
    //     key: "id",
    //   },
    //   onDelete: "CASCADE",
    // },
    colour_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: Colour,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    product_model: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    // quantity: {
    //   type: DataTypes.INTEGER,
    //   allowNull: true,
    //   defaultValue: 0,
    // },
    sort_order: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0,
    },
    keywords: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "products",
    sequelize,
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    underscored: true,
  }
);

export default Product;
