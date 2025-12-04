import { Article } from "../models";
import DataService from "../utils/data.service";

class ArticleService extends DataService<Article> {
  constructor() {
    super(Article, []);
  }

}

export default ArticleService;