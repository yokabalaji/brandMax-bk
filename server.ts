import express from "express";
import cookieParser from "cookie-parser";
import userRouter from "./src/routes/user.router";
import notFoundMiddleware from "./src/middlewares/not.found.middleware";
import errorMiddleware from "./src/middlewares/error.middleware";
import authRouter from "./src/routes/auth.router";
import sequelize from "./src/config/dbConfig";
import './src/models/index';
import { swaggerOptions } from "./src/config/swagger.config";
import { createProxyMiddleware } from "http-proxy-middleware";
// const swaggerJsdoc = require("swagger-jsdoc");
// const swaggerUi = require("swagger-ui-express");
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import config from "./src/config/config";
import apiList from "./src/utils/api.list";

const app = express();
const port = 8080;

// const options = {
//   definition: {
//     openapi: "3.0.0",
//     info: {
//       title: "yokabalaji article blog website backend",
//       version: "0.1",
//     },
//     servers: [
//       {
//         url: "http://localhost:8080/",
//       },
//     ],
//   },
//   apis: [
//     "./src/routes/article.router.ts",
//     "./src/routes/comment.router.ts",
//     "./src/routes/like.router.ts",
//     "./src/routes/rating.router.ts",
//     "./src/routes/user.router.ts",
//   ],
// };

// const openapiSpecification = swaggerJsdoc(options);
// app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openapiSpecification));


app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

/** Home GET Request */
/**
 * @swagger
 * /:
 *   get:
 *     summary: Home GET Request
 *     description: Returns a message for the home endpoint.
 *     responses:
 *       201:
 *         description: Successful response with a message.
 */
app.get("/", (req, res) => {
  res.status(201).json("Home GET Request");
});

/** API routes */
// app.use("/api/user", userRouter);
// app.use("/api/auth", authRouter);
// app.use(
//   "/api",
//   createProxyMiddleware({
//     target:  `${config.BASE_URL}${port}`,
//     changeOrigin: true,
//   })
// );

apiList.forEach(({ route, port,endpoint }) => {
  app.use(
    endpoint,route
  );
});
const spec = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(spec));

sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("Tables created/updated successfully!");
  })
  .catch((err) => {
    console.error("Error creating tables:", err);
  });
/** Start server only when we have a valid connection */
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

app.use(notFoundMiddleware);
app.use(errorMiddleware);
