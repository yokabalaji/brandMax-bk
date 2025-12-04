import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/dbConfig";

export interface TaxAttributes {
  id: number;
  tax: string;
  percentage: string;
  created_at?: Date;
  updated_at?: Date;
  is_active?: boolean;
}

export interface TaxCreationAttributes
  extends Optional<TaxAttributes, "id" | "created_at" | "updated_at"> {}

export class Tax
  extends Model<TaxAttributes, TaxCreationAttributes>
  implements TaxAttributes
{
  id!: number;
  tax!: string;
  percentage!: string;
}

Tax.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    tax: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
     percentage: {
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
    tableName: "Taxs",
    sequelize,
    timestamps: true,
    underscored: true,
  }
);

export default Tax;
