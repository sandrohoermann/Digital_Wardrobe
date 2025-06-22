import { WebSocketServer, WebSocket } from 'ws';
import { parse } from 'url';
import logger from '../logger/logger';
import { Server } from 'http';

type ClientType = 'scanner' | 'frontend';

const scanners = new Set<WebSocket>();
const frontends = new Set<WebSocket>();
const clientTypes = new Map<WebSocket, ClientType>();

export function setupWebSocket(server: Server): void {
  const wss = new WebSocketServer({ server });

  wss.on('connection', (ws: WebSocket, req) => {
    logger.info('New client is trying to connect');
    let clientType: ClientType | undefined;

    try {
      const { query } = parse(req.url!, true);
      const q = query.client;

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

    if (clientType === 'scanner') {
      scanners.add(ws);
      logger.info('RFID scanner connected');
    } else {
      frontends.add(ws);
      logger.info('Frontend connected');
    }

    ws.on('message', (message: Buffer) => {
      const type = clientTypes.get(ws);
      logger.info(`[${type}] says: ${message.toString()}`);

      if (type === 'scanner') {
        frontends.forEach(client => {
          if (client.readyState === WebSocket.OPEN) {
            logger.info(`Forwarding message to frontend: ${message.toString()}`);
            client.send(message.toString());
          }
        });
      }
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
