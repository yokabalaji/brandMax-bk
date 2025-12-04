import Address from "./address.model";
import Article from "./articles.model";
import { Cart } from "./cart.model";
import Category from "./category.model";
import Colour from "./colours.model";
import { OrderItems } from "./order-item.model";
import { Order } from "./order.model";
import ProductSize from "./product-size.model";
import Product from "./product.model";
import Size from "./sizes.model";
import Tax from "./tax.model";
import User from "./user.model";

Category.hasMany(Product, { foreignKey: "category_id", as: "products" });
Article.hasMany(Product, { foreignKey: "article_id", as: "products" });
Colour.hasMany(Product, { foreignKey: "colour_id", as: "variants" });

Product.belongsTo(Category, { foreignKey: "category_id", as: "category" });
Product.belongsTo(Article, { foreignKey: "article_id", as: "article" });
Product.belongsTo(Colour, { foreignKey: "colour_id", as: "colour" });


Size.hasMany(ProductSize, { foreignKey: "size_id", as: "mappedProducts" });
ProductSize.belongsTo(Size, { foreignKey: "size_id", as: "size" });


User.hasMany(Cart, { foreignKey: "user_id", as: "cartItems" });
Cart.belongsTo(User, { foreignKey: "user_id", as: "user" });

Product.hasMany(Cart, { foreignKey: "product_id", as: "productCart" });
Cart.belongsTo(Product, { foreignKey: "product_id", as: "product" });

Size.hasMany(Cart, { foreignKey: "size_id", as: "cartSizes" });
Cart.belongsTo(Size, { foreignKey: "size_id", as: "size" });


User.hasMany(Address, { foreignKey: "user_id", as: "addresses" });
Address.belongsTo(User, { foreignKey: "user_id", as: "user" });



User.hasMany(Order, { foreignKey: "user_id", as: "orders" });
Order.belongsTo(User, { foreignKey: "user_id", as: "user" });

Address.hasMany(Order, { foreignKey: "address_id", as: "orders" });
Order.belongsTo(Address, { foreignKey: "address_id", as: "shippingAddress" });

Order.hasMany(OrderItems, { foreignKey: "order_id", as: "items" });
OrderItems.belongsTo(Order, { foreignKey: "order_id", as: "order" });

Product.hasMany(OrderItems, { foreignKey: "product_id", as: "orderItems" });
OrderItems.belongsTo(Product, { foreignKey: "product_id", as: "product" });

Size.hasMany(OrderItems, { foreignKey: "size_id", as: "orderItemSizes" });
OrderItems.belongsTo(Size, { foreignKey: "size_id", as: "size" });

Product.hasMany(ProductSize, {
  foreignKey: "product_id",
  as: "productSizes",
});

ProductSize.belongsTo(Product, {
  foreignKey: "product_id",
  as: "product",
});


export {
  Product,
  User,
  Address,
  Category,
  Colour,
  Tax,
  Order,
  OrderItems,
  Cart,
  Size,
  Article,
  ProductSize,
};
