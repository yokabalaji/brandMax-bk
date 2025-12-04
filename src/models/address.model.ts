import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/dbConfig";

export interface AddressAttributes {
  id: number;
  name: string;
  user_id?: number;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  state: string;
  created_at?: Date;
  updated_at?: Date;
  is_active?: boolean;
}

export interface AddressCreationAttributes
  extends Optional<AddressAttributes, "id" | "created_at" | "updated_at"> {}

export class Address
  extends Model<AddressAttributes, AddressCreationAttributes>
  implements AddressAttributes
{
  id!: number;
  name!: string;
  phone!: string;
  address!: string;
  user_id!: number;
  city!: string;
  pincode!: string;
  state!: string;
  otp?: number;
}

Address.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    phone: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
    address: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    city: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    pincode: {
      type: DataTypes.STRING(8),
      allowNull: false,
    },
    state: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "users", key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: "address",
    sequelize,
    timestamps: true,
    underscored: true,
  }
);

export default Address;
