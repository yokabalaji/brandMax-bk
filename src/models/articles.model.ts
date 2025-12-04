import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/dbConfig";

export interface ArticleAttributes {
  id: number;
  name: string;
  code: string;
  created_at?: Date;
  updated_at?: Date;
  is_active?: boolean;
}

export interface ArticleCreationAttributes
  extends Optional<ArticleAttributes, "id" | "created_at" | "updated_at"> {}

export class Article
  extends Model<ArticleAttributes, ArticleCreationAttributes>
  implements ArticleAttributes
{
  id!: number;
  name!: string;
  code!: string;
}

Article.init(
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
     code: {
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
    tableName: "articles",
    sequelize,
    timestamps: true,
    underscored: true,
  }
);

export default Article;
