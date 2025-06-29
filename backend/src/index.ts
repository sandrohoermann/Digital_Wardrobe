import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import router from './Routes';
import logger from './logger/logger';
import { createServer } from 'http';
import { setupWebSocket } from './websocket/webSocketServer';
import swaggerDocs from './utils/swagger';
import path from "path";
import cookieParser from 'cookie-parser';

const app = express();

const port = 3000;

const API_VERSION = "/api1";

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use(cookieParser());

app.use(express.json());

// this makes the files able to be accessed through : http://localhost:3000/uploads/<filename>
//app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Serve upload images static files in the uploads directory
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

// Serve test images static files in the db/init/images directory
// this is because the index.ts file is compiled to the dist folder, so we need to go up one level
app.use("/src/db/init/images", express.static(path.join(__dirname,"..", "src", "db", "init", "images")));

// frontend access on backend is usually denied for security reasons
app.use(cors({
    origin: 'http://localhost:5173',  // restrict origin to frontend URL
    credentials: true
}));

app.use(API_VERSION, router);


//frontend access on backend is usually denied for security reasons


app.use(API_VERSION, router);

swaggerDocs(app, port);

const server = createServer(app);

setupWebSocket(server);

server.listen(port, () => {
  logger.info(`Server is running on http://localhost:${port}`);
});

const mongoUrl = process.env.MONGO_URL || 'mongodb://blabla:password@mongodb:27017/?authSource=admin';

mongoose.connect(mongoUrl)
  .then(() => {
    logger.info('Connected to MongoDB');
  })
  .catch((err) => {
    logger.error(err, 'Error connecting to MongoDB:');
  });