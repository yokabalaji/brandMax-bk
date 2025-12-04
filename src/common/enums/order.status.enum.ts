export enum OrderStatus {
  Pending = "pending",
  Processing = "processing",
  shipped = "shipped",
  delivered = "delivered",
  cancelled = "cancelled",
}

export enum PaymentMethod {
  online = "online",
  offline = "offline",
}

export enum PaymentStatus {
  pending = "pending",
  paid = "paid",
  failed = "failed",
}
