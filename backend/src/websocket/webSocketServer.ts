import { WebSocketServer, WebSocket } from 'ws';
import { parse } from 'url';
import logger from '../logger/logger';
import { Server } from 'http';

import ClothingItem from '../model/ClothingItem';

type ClientType = 'scanner' | 'frontend';

const scanners = new Set<WebSocket>();
const frontends = new Set<WebSocket>();
const clientTypes = new Map<WebSocket, ClientType>();

export function setupWebSocket(server: Server): void {
  const wss = new WebSocketServer({ server });

  // When a client is trying to connect
  wss.on('connection', (ws: WebSocket, req) => {
    logger.info('New client is trying to connect');
    let clientType: ClientType | undefined;

    try {
      const { query } = parse(req.url!, true);
      const q = query.client;

      // Check if the client type is 'scanner' or 'frontend'
      if (q === 'scanner' || q === 'frontend') {
        clientType = q;
        clientTypes.set(ws, clientType);
      }
    } catch (error) {
      logger.error('Error while parsing client from URL:', error);
      ws.close();
      return;
    }

    if (!clientType) {
      logger.warn('unknown or missing client type');
      ws.close();
      return;
    }
    
    // Adding the clent to the appropriate set
    if (clientType === 'scanner') {
      scanners.add(ws);
      logger.info('RFID scanner connected');
    } else {
      frontends.add(ws);
      logger.info('Frontend connected');
    }

    ws.on('message', async (message: Buffer) => {
      const type = clientTypes.get(ws);
      logger.info(`[${type}] says: ${message.toString()}`);

      // Check if the message is a 12-digit number
      const scannerId = message.toString().trim();
      if (/^\d{12}$/.test(scannerId)) {
        // search for the scannerId in the database
        let clothingItemExists = false;
        let inWardrobeStatus = undefined;
        try {
          const item = await ClothingItem.findOne({ scannerId });

          if (item) {
            // Toggle inWardrobe
            const newInWardrobe = !item.inWardrobe;
            let update: any = { inWardrobe: newInWardrobe };

            // If the item is took out of the wardrobe, increment numWear
            if (!newInWardrobe) {
              update.$inc = { numWear: 1 };
            }
            // update the item in the database
            await ClothingItem.updateOne({ _id: item._id }, update);
            inWardrobeStatus = newInWardrobe;
          }

          clothingItemExists = !!item;
        } catch (err) {
          logger.error(err, 'DB-error while searching for scannerId');
        }

        // Prepare the response object
        const response = {
          scannerID: scannerId,
          createClothingItem: !clothingItemExists,
          ...(clothingItemExists && { inWardrobe: inWardrobeStatus })
        };

        // send json response to frontend
        frontends.forEach(client => {
          if (client.readyState === WebSocket.OPEN) {
            logger.info(`Forwarding JSON to frontend: ${JSON.stringify(response)}`);
            client.send(JSON.stringify(response));
          }
        });
      } else {
        logger.warn(`Received message from ${type} that is not a scanner ID: ${message.toString()}`);
      };
    });
    

    ws.on('close', () => {
      const type = clientTypes.get(ws);
      clientTypes.delete(ws);
      if (type === 'scanner') scanners.delete(ws);
      if (type === 'frontend') frontends.delete(ws);
      logger.info(`${type} disconnected`);
    });
  });
}
