# Use a Node.js base image
FROM node:20-alpine AS builder

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY src/backend/package*.json ./

# Install dependencies
RUN npm install

# Copy the TypeScript configuration
COPY src/backend/tsconfig.node.json ./tsconfig.json

# Copy the source code
COPY src/backend/ ./

# Run the TypeScript build
RUN npm run build

# Expose the application port
EXPOSE 3000

# Start the server
CMD ["node", "dist/index.js"]