# Use a Node.js base image
FROM node:20-alpine AS builder

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY backend/package*.json ./

# Install dependencies
RUN npm install

# Copy the TypeScript configuration
COPY backend/tsconfig.node.json ./tsconfig.json

# Copy the source code
COPY backend ./

#creates the uploads directory for image files
RUN mkdir -p uploads

# Run the TypeScript build
RUN npm run build

# Expose the application port
EXPOSE 3000

# Start the server
CMD ["node", "dist/server.js"]