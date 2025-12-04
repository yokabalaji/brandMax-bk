export interface OrderProductInput {
  product_id: number;
  size_id: number;
  quantity: number;
}

export interface CreateOrderRequest {
  user_id: number;
  total_amount: number;
  address_id: number;
  payment_method: string;
  product: OrderProductInput[];
}
