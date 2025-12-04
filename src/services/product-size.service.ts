import ProductSize from "../models/product-size.model";
import DataService from "../utils/data.service";

class ProductSizeService extends DataService<ProductSize> {
  constructor() {
    super(ProductSize, []);
  }
}

export default ProductSizeService;