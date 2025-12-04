import { Order } from "../models";
import DataService from "../utils/data.service";

class OrderService extends DataService<Order> {
  constructor() {
    super(Order, []);
  }
}

export default OrderService;
