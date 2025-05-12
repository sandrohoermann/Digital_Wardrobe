import express from 'express';
import mongoose from 'mongoose';
import router from './Routes';
import logger from './logger/logger';
import { createServer } from 'http';
import { WebSocketServer } from 'ws';

const app = express();

const port = 3000;

app.use(express.json());

app.use("/", router);

const server = createServer(app);

const wss = new WebSocketServer({ server });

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