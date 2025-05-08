import express from 'express';
import mongoose from 'mongoose';
import router from './Routes';
import logger from './logger/logger';

const app = express();
const port = 3000;

app.use("/", router)

app.listen(port, () => {
  logger.info(`Server is running on http://localhost:${port}`);
});

app.use(express.json());

app.use("/", router);

const mongoUrl = process.env.MONGO_URL || 'mongodb://blabla:password@mongodb:27017/?authSource=admin';

mongoose.connect(mongoUrl)
  .then(() => {
    logger.info('Connected to MongoDB');
  })
  .catch((err) => {
    logger.error(err, 'Error connecting to MongoDB:');
  });