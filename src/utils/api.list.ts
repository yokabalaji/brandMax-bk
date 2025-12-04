// import config from "../config/config";
// import addressRouter from "../routes/address.router";
// import authRouter from "../routes/auth.router";
// import cartRouter from "../routes/cart.router";
// import orderRouter from "../routes/order.router";
// import productRouter from "../routes/product.router";
// import taxRouter from "../routes/tax.router";
// import userRouter from "../routes/user.router";

// export default [
//   {
//     service: "user",
//     port: config.PORT,
//     endpoint: "/user",
//     route: userRouter,
//   },
//   {
//     service: "auth",
//     port: config.PORT,
//     endpoint: "/auth",
//     route: authRouter,
//   },
//   {
//     service: "product",
//     port: config.PORT,
//     endpoint: "/product",
//     route: productRouter,
//   },
//   {
//     service: "cart",
//     port: config.PORT,
//     endpoint: "/product/cart",
//     route: cartRouter,
//   },
//   {
//     service: "address",
//     port: config.PORT,
//     endpoint: "/user/address",
//     route: addressRouter,
//   },
//   {
//     service: "order",
//     port: config.PORT,
//     endpoint: "/product/order",
//     route: orderRouter,
//   },
//   {
//     service: "tax",
//     port: config.PORT,
//     endpoint: "/product/tax",
//     route: taxRouter,
//   },
// ];

import config from "../config/config";
import addressRouter from "../routes/address.router";
import authRouter from "../routes/auth.router";
import cartRouter from "../routes/cart.router";
import orderRouter from "../routes/order.router";
import productRouter from "../routes/product.router";
import taxRouter from "../routes/tax.router";
import userRouter from "../routes/user.router";

export default [
  {
    service: "auth",
    port: config.PORT,
    endpoint: "/auth",
    route: authRouter,
  },
  {
    service: "users",
    port: config.PORT,
    endpoint: "/users",
    route: userRouter,
  },
  {
    service: "addresses",
    port: config.PORT,
    endpoint: "/addresses",
    route: addressRouter,
  },
  {
    service: "products",
    port: config.PORT,
    endpoint: "/products",
    route: productRouter,
  },
  {
    service: "cart",
    port: config.PORT,
    endpoint: "/cart",
    route: cartRouter,
  },
  {
    service: "orders",
    port: config.PORT,
    endpoint: "/orders",
    route: orderRouter,
  },
  {
    service: "tax",
    port: config.PORT,
    endpoint: "/tax",
    route: taxRouter,
  },
];
