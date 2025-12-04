import { Includeable } from "sequelize";
import { Cart, Product, Size, User } from "../models";
import DataService from "../utils/data.service";

class CartService extends DataService<Cart> {
  constructor(include: Includeable[] = []) {
    super(
      Cart,
      include.length
        ? include
        : [{ model: User }, { model: Product }, { model: Size }]
    );
  }
}
export default CartService;
