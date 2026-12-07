// reference to express npm lib
import express, { Request,  Response, Application } from 'express';
import bodyParser from 'body-parser'; // to read body of http post / put requests
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import mongoose from 'mongoose';
import cors from "cors";

// local file imports
import spices from './controllers/spiceController.js';

// create instance of a new express application
const app: Application = express();
app.use(express.json()); 


// mongoose db conn
const db: string = process.env.DB || "";

mongoose.connect(db, {})
    .then((res) => console.log("Connected to MongoDB"))
    .catch((err) => console.log(err));


// cors config - allow our react client to make api calls
app.use(cors({
    origin: process.env.CLIENT_DOMAIN || "http://localhost:3000",
    methods: "GET,POST,PUT,DELETE,HEAD,OPTIONS",
    allowedHeaders: "Content-Type"
}));


// swagger setup
const swaggerSpec = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Spice API',
            version: '1.0.0'
        }
    },
    apis: ['./dist/controllers/*.js'] 
};

// Create document from specs
const openApiSpecs = swaggerJSDoc(swaggerSpec);
app.use('/api-docs', swaggerUi.serve,  swaggerUi.setup(openApiSpecs));

// Map url
app.use('/api/v1/spices', spices)

// run express web server & listen for http requests
const port = process.env.PORT || 4000;
app.listen(port, () => {
    console.log(`Express running at http://localhost:${port}/api/v1/spices`);
});