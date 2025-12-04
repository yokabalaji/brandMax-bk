import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/dbConfig";
import {
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
} from "../common/enums/order.status.enum";

export interface OrderAttributes {
  id: number;
  user_id: number;
  total_amount: number;
  payment_method: PaymentMethod;
  order_status: OrderStatus;
  address_id: number;
  payment_status?: PaymentStatus;
  created_at?: Date;
  updated_at?: Date;
  is_active?: boolean;
}

export interface OrderCreationAttributes
  extends Optional<OrderAttributes, "id" | "created_at" | "updated_at"> {}

export class Order
  extends Model<OrderAttributes, OrderCreationAttributes>
  implements OrderAttributes
{
  id!: number;
  total_amount!: number;
  user_id!: number;
  order_status!: OrderStatus;
  payment_method!: PaymentMethod;
  payment_status!: PaymentStatus;
  address_id!: number;
}

// Order.init(
//   {
//     id: {
//       type: DataTypes.INTEGER,
//       autoIncrement: true,
//       primaryKey: true,
//     },
//     total_amount: {
//       type: DataTypes.INTEGER,
//       allowNull: true,
//     },
//     address_id: {
//       type: DataTypes.INTEGER,
//       allowNull: true,
//       references: { model: "address", key: "id" },
//       onDelete: "CASCADE",
//       onUpdate: "CASCADE",
//     },
//     user_id: {
//       type: DataTypes.INTEGER,
//       allowNull: true,
//       references: { model: "sizes", key: "id" },
//       onDelete: "CASCADE",
//       onUpdate: "CASCADE",
//     },
//     is_active: {
//       type: DataTypes.BOOLEAN,
//       allowNull: false,
//       defaultValue: true,
//     },
//     order_status: {
//       type: DataTypes.ENUM(
//         "pending",
//         "processing",
//         "shipped",
//         "delivered",
//         "cancelled"
//       ),
//       allowNull: false,
//       defaultValue: OrderStatus.Pending,
//     },
//     payment_method: {
//       type: DataTypes.ENUM("online", "offline"),
//       allowNull: false,
//     },
//   },
//   {
//     tableName: "orders",
//     sequelize,
//     timestamps: true,
//     underscored: true,
//   }
// );

Order.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "users", key: "id" },
    },

    address_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "address", key: "id" },
    },

    total_amount: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    order_status: {
      type: DataTypes.ENUM(
        "pending",
        "processing",
        "shipped",
        "delivered",
        "cancelled"
      ),
      defaultValue: "pending",
    },

    payment_method: {
      type: DataTypes.ENUM("online", "offline"),
      allowNull: false,
    },
    payment_status: {
      type: DataTypes.ENUM("pending", "paid", "failed"),
      allowNull: false,
      defaultValue:PaymentStatus.pending,
    },

    is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
  },
  { tableName: "orders", sequelize, underscored: true, timestamps: true }
);
