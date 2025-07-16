/**
 * PLEASE READ THIS FIRST!
 * 
 * WebSocket client for testing purposes.
 * 
 * This vlient simulates real-time communication with the server
 * during development, without needing the actual hardware connected.
 * 
 * Functionality:
 * - Connects to a MongoDB database to fetch clothing items.
 * - Handles WebSocket messages:
 *   - 'sendNewId' → responds with a generated UUID.
 *   - 'checkInClothingItem' → responds with a clothing item ID from the database.
 * 
 * How to use:
 * 1. Start the client. (navigate to the mock_scanner folder within the console and run 'ts-node .\mockWebsocketScanner.ts')
 * 2. Enter '1' to send a new ID to the server.
 * 3. Enter '2' to send a clothing item ID from the database. 
 * 4. Enter '3' to close the client.
 * 5. Enter any other input to send it to the server.
 * 
 * Please note, that the dependencies 'ws', 'readline', and 'mongoose' must be installed.
 **/

import { WebSocket } from 'ws';
import * as readline from 'readline';
import mongoose from 'mongoose';
import ClothingItem from '../model/ClothingItem';
import logger from '../logger/logger';

const SERVER_URL = 'ws://localhost:3000/?client=scanner';
const mongoUrl = process.env.MONGO_URL || 'mongodb://blabla:password@localhost:27017/myWardrobe?authSource=admin';

// Connection to MongoDB
mongoose.connect(mongoUrl)
  .then(() => logger.info('Connected to MongoDB'))
  .catch((err) => logger.error(err, 'MongoDB connection error:'));

// initiate webSocket-client connection
const ws = new WebSocket(SERVER_URL);

// implement readline for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: 'scanner> ',
});

// connection successful
ws.on('open', () => {
  logger.info(`Connected with Websocket Server under ${SERVER_URL}`);
  rl.prompt();
});

// handle user input
rl.on('line', async (line) => {
  const input = line.trim();

  if (input === '1') {
    ws.send(Math.floor(Math.random() * 1e12).toString().padStart(12, '0')); // send a random 12-digit number as a new ID

  } else if (input === '2') {
    try {
      // find a clothing item in the database and send its scannerId
      const item = await ClothingItem.findOne({});
      if (item) {
        logger.info(`sending clothingItem-ID: ${item.scannerId}`);
        ws.send(item.scannerId);
      } else {
        logger.warn('No clothing item found in the database');
      }
    } catch (error) {
      logger.error(error, 'Error while trying to find clothing item:');
    }

  } else if (input === '3') {
    rl.close();
    ws.close();
    process.exit(0);

  } else {
    // send any other input
    ws.send(input);
  }

  rl.prompt();
});

// incoming messages from server
ws.on('message', (data) => {
  logger.info(`Message from server: ${data.toString()}`);
});

// handle errors
ws.on('error', (err) => {
  logger.error(err, 'WebSocket-Error:');
});

// close connection
ws.on('close', () => {
  logger.info('Connection closed');
});
