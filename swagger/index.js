const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

// Definition for Swagger UI documentation.
const swaggerDefinition = {
    openapi: "3.0.3",  // Using OpenAPI version 3.0.3.
    info: {
        title: 'Sport Inventry API Documentation',  // Title of the API documentation.
        version: "3.0.3",  // API version.
        description: 'Sport Inventry  API Information Document.'  // Description of the API.
    },
    servers: [
        {
            url:'http://localhost:5000/api'  // URL of the server.
        }
    ],
    components: {
        securitySchemes:
        {
            authorization:  // Security scheme for authorization using JWT.
            {
                type: "apiKey",
                name: 'authorization',
                scheme: "",
                bearerFormat: "JWT",
                in: "header",
                "description": "Authentication token"

            }
        }
    },
    security: [
        {
            client: [],  // Empty client security.
            access_token: [],  // Empty access token security.
        },
    ],
};

// Generate Swagger documentation using the above definition and controllers' API.
const swaggerDoc = swaggerJSDoc({
    swaggerDefinition,
    apis: ['./controllers/**/*.js']
});

// Options for Swagger UI.
const options = {
    syntaxHighlight: {
        activated: false,  // Deactivate syntax highlighting.
        theme: 'agate'  // Use 'agate' theme.
    },
    customSiteTitle: 'Sport Inventry  API',  // Custom title for the Swagger UI site.
    swaggerOptions: {
        persistAuthorization: false  // Persist authorization data.
    }
};

// Exporting the middleware for integrating Swagger with Express.
module.exports = (app) => {
    // Endpoint to serve the Swagger JSON definition.
    app.get('/swagger.json', (req, res) => {
        res.setHeader('Content-Type', 'application/json');
        res.send(swaggerDoc);
    });
    // Endpoint to serve the Swagger UI.
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc, options));
}