import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/dbConfig";

export interface SizeAttributes {
  id: number;
  size: string;
  created_at?: Date;
  updated_at?: Date;
  is_active?: boolean;
}

export interface SizeCreationAttributes
  extends Optional<SizeAttributes, "id" | "created_at" | "updated_at"> {}

export class Size
  extends Model<SizeAttributes, SizeCreationAttributes>
  implements SizeAttributes
{
  id!: number;
  size!: string;
}

Size.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
     size: {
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
    tableName: "sizes",
    sequelize,
    timestamps: true,
    underscored: true,
  }
);

export default Size;
