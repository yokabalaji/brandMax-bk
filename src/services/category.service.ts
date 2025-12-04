import { Category } from "../models";
import DataService from "../utils/data.service";

class CategoryService extends DataService<Category> {
  constructor() {
    super(Category, []);
  }

}

export default CategoryService;