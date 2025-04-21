# Use a Node.js base image
FROM node:20-alpine AS builder

# Set the working directory
WORKDIR /app

# Copy package.json, tsconfig.json, and source files
COPY src/backend/package*.json ./
COPY tsconfig.json ./
COPY src/backend ./src

# Install dependencies and build the project
RUN npm install
RUN npm run build

# Expose the application port
EXPOSE 3000

# Start the server
CMD ["node", "dist/index.js"]