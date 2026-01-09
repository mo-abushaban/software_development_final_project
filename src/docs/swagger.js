const swaggerJSDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Gaza Aid News API",
      version: "1.0.0",
      description: "API for scraping Gaza aid news, listing, and liking.",
    },
    servers: [
      { url: "http://localhost:3000", description: "Local" },
    ],
    components: {
      securitySchemes: {
        AdminApiKey: {
          type: "apiKey",
          in: "header",
          name: "x-api-key",
          description: "Admin key required for /api/admin/* endpoints",
        },
      },
      schemas: {
        News: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            title: { type: "string", example: "إعلان مساعدات ..." },
            url: { type: "string", example: "https://www.motqdmon.com/..." },
            publishedText: { type: "string", nullable: true, example: "يناير 09, 2026" },
            publishedAt: { type: "string", format: "date-time", nullable: true },
            likes: { type: "integer", example: 5 },
          },
        },
        StandardResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: true },
            message: { type: "string", example: "OK" },
            data: { nullable: true },
            meta: { nullable: true },
          },
        },
        PaginationMeta: {
          type: "object",
          properties: {
            page: { type: "integer", example: 1 },
            limit: { type: "integer", example: 10 },
            total: { type: "integer", example: 120 },
            totalPages: { type: "integer", example: 12 },
          },
        },
      },
    },
  },

  apis: ["./src/routes/*.js", "./src/controllers/*.js"],
};

module.exports = swaggerJSDoc(options);
