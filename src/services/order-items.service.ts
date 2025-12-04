import { OrderItems } from "../models";
import DataService from "../utils/data.service";

class OrderItemsService extends DataService<OrderItems> {
  constructor() {
    super(OrderItems, []);
  }
}

export default OrderItemsService;
