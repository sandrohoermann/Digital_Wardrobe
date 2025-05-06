/**
 * Logger for backend using pino library
 */
import pino from 'pino';


const logger = pino(
  {
    level: 'trace',
    formatters: {
      bindings: () => ({}) //no information like hostname etc.
    },
    transport: { //defines where to write logs
      targets: [
        // Logs in file in docker --> later mapped onto file on hostdevice
        {
          target: 'pino-pretty', //making the logs more readable
          level: 'info',
          options: {
            colorize: false,
            destination: '/app/backend-docker.log',
            translateTime: 'SYS:yyyy-mm-dd HH:MM:ss',
          }
        },
        // Logs in terminal
        {
          target: 'pino-pretty',
          level: 'info',
          options: {
            colorize: true,
            translateTime: 'SYS:yyyy-mm-dd HH:MM:ss',
          }
        }
      ]
    }
  }
);


export default logger;

