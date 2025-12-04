import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/dbConfig";

export interface CategoryAttributes {
  id: number;
  name: string;
  code:string;
  created_at?: Date;
  updated_at?: Date;
  is_active?: boolean;
}

export interface CategoryCreationAttributes
  extends Optional<CategoryAttributes, "id" | "created_at" | "updated_at"> {}

export class Category
  extends Model<CategoryAttributes, CategoryCreationAttributes>
  implements CategoryAttributes
{
  id!: number;
  name!: string;
  code!:string;
}

Category.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    code:{
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: "categories",   
    sequelize,               
    timestamps: true,
    underscored: true,
  }
);

export default Category;
