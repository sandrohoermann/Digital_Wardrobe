/**
 * WebSocket server for testing purposes.
 * 
 * This server simulates real-time communication with a client (e.g., a Raspberry Pi)
 * during development, without needing the actual hardware connected.
 * 
 * Functionality:
 * - Connects to a MongoDB database to fetch clothing items.
 * - Handles WebSocket messages:
 *   - 'sendNewId' → responds with a generated UUID.
 *   - 'checkInClothingItem' → responds with a clothing item ID from the database.
 **/

/*import { WebSocketServer } from 'ws';
import { v4 as uuidv4 } from 'uuid'; // To generate unique identifiers
import mongoose from 'mongoose';
import ClothingItem from '../model/ClothingItem';


const mongoUrl = process.env.MONGO_URL || 'mongodb://blabla:password@mongodb:27017/?authSource=admin';

// Connect to MongoDB
mongoose.connect(mongoUrl)
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB:', err);
  });

// Create WebSocket-Server listening on Port 8080
const wss = new WebSocketServer({ port: 8080 });

// Fetch one random clothing item from the database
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

// Middleware for Websocket server: runs whenever a client connects to the WebSocket server
wss.on('connection', (ws) => {
  console.log('Client connected');

  // Handle incoming messages from the client
  ws.on('message', (message) => {

    // If the client requests a new UUID
    if (message.toString() === 'sendNewId') {
      console.log('Received request for new ID');
      const uid = uuidv4();
      ws.send(uid);    //new ID is being sent back

      // If the client wants to check in a ClothingItem
    } else if  (message.toString() === 'checkInClothingItem') {
      console.log(`Received request for clothing items: ${message}`);

      // Fetch clothing item and send its ID to the client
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

*/