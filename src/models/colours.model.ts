import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/dbConfig";

export interface ColourAttributes {
  id: number;
  color: string;
  color_code: string;
  created_at?: Date;
  updated_at?: Date;
  is_active?: boolean;
}

export interface ColourCreationAttributes
  extends Optional<ColourAttributes, "id" | "created_at" | "updated_at"> {}

export class Colour
  extends Model<ColourAttributes, ColourCreationAttributes>
  implements ColourAttributes
{
  id!: number;
  color!: string;
  color_code!: string;
}

Colour.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    color: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
     color_code: {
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
    tableName: "colours",
    sequelize,
    timestamps: true,
    underscored: true,
  }
);

export default Colour;
