const swaggerJSDoc = require("swagger-jsdoc");
const path = require("path");
const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Notes API",
            version: "1.0.0",
            description: "API documentation for Notes App",
        },
        servers: [
            {
                url: "http://localhost:3000",
            },
        ],
    },
    apis: [path.join(__dirname, "../routes/*.js")],
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;