import path from "path";

export const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "BrandMAx Server Api Documentation",
      version: "1.0.0",
      description: `BrandMax Api`,
    },
     servers: [
      { url: "http://localhost:8080" },
      { url: "https://gn6h80qr-8080.inc1.devtunnels.ms/" },
    ],
    components: {
      schemas: {
        ErrorResponse: {
          type: "object",
          properties: {
            statusCode: { type: "integer", example: 400 },
            message: { type: "string", example: "Invalid request" },
            error: { type: "string", example: "Bad Request" },
          },
        },
      },
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: [path.resolve(__dirname, "../../src/routes/*.ts")],
};
