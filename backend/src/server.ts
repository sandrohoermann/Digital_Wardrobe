import { createServer } from 'http';
import app from './index';
import mongoose from 'mongoose';
import { setupWebSocket } from './websocket/webSocketServer';
import logger from './logger/logger';
import swaggerDocs from './utils/swagger';

const port =  3000;

const mongoUrl = process.env.MONGO_URL || 'mongodb://blabla:password@mongodb:27017/?authSource=admin';

if (process.env.NODE_ENV !== 'test') {
    swaggerDocs(app, port);
    const server = createServer(app);
    setupWebSocket(server);

    mongoose.connect(mongoUrl)
        .then(() => {
            logger.info('Connected to MongoDB');
            server.listen(port, () => {
                logger.info(`Server running on http://localhost:${port}`);
            });
        })
        .catch((err) => {
            logger.error(err, 'Error connecting to MongoDB');
        });
}
