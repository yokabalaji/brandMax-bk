import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/dbConfig";

export interface UserAttributes {
  id: number;
  name: string;
  phone: string;
  user_type: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
  state: string;
  otp?: number;
  is_active?: boolean;
}

export interface UserCreationAttributes
  extends Optional<UserAttributes, "id"> {}

export class User
  extends Model<UserAttributes, UserCreationAttributes>
  implements UserAttributes
{
  id!: number;
  name!: string;
  phone!: string;
  user_type!: string;
  email!: string;
  address!: string;
  city!: string;
  pincode!: string;
  state!: string;
  otp?: number;
  is_active?: boolean;
}

User.init(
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
    user_type: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    phone: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
    otp: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING(50),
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
    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    tableName: "users",
    sequelize,
    timestamps: true,
    underscored: true,
  }
);

export default User;
