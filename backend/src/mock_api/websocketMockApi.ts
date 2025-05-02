import { WebSocketServer } from 'ws';
import { v4 as uuidv4 } from 'uuid';
import mongoose from 'mongoose';
import ClothingItem from '../model/ClothingItem';

// Erstelle WebSocket-Server auf Port 8080
const wss = new WebSocketServer({ port: 8080 });

const mongoUrl = process.env.MONGO_URL || 'mongodb://blabla:password@mongodb:27017/?authSource=admin';

// Connect to MongoDB
mongoose.connect(mongoUrl)
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB:', err);
  });

// fetch one random clothing item from the database
async function getClothingItem() {
  try {
    const clothingItem = await ClothingItem.findOne({});
    return clothingItem;
  }
  catch (error) {
    console.error('Error fetching clothing item:', error);
    throw error;
  }
}

// Middleware for Websocket server
wss.on('connection', (ws) => {
  console.log('Client connected');

  //when a message is received from the client
  // send a UUID back to the client
  ws.on('message', (message) => {
    if (message.toString() === 'sendNewId') {
      console.log('Received request for new ID');
      const uid = uuidv4(); // UUID generieren
      ws.send(uid);    
    } else if  (message.toString() === 'checkInClothingItem') {
      console.log('Received request for clothing items');
      getClothingItem()
        .then((clothingItem) => {
          if (clothingItem) {
            ws.send(clothingItem._id.toString());
          } else {
            ws.send('No clothing item found');
          }
        })
        .catch((error) => {
          console.error('Error sending clothing item:', error);
          ws.send('Error fetching clothing item');
        });
    }
  });

  //when the connection is closed
  ws.on('close', () => {
    console.log('Client disconnected');
  });
});

console.log('WebSocket server running on ws://localhost:8080');
