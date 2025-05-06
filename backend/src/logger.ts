/**
 * Logger for backend using pino library
 */
import pino from 'pino';
import { multistream, destination } from 'pino';

const logger = pino(
  {
    level: 'trace',
    formatters: {
      bindings: () => ({})
    }
  },
  multistream([
    { level: 'info', stream: destination('./backend.log') },      // Datei
    { level: 'info', stream: process.stdout }                     // rohe Konsole (ohne pretty)
  ])
);

export default logger;

