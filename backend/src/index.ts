import express, { Request, Response } from "express";

// Create a new express application instance
const app = express();

// Set the network port
const port = 3000;

// Define the root path with a greeting message
app.get("/", (_req: Request, res: Response) => {
  res.send('Hello, Digital Wardrobe!');
});

// Start the Express server
app.listen(port, () => {
    console.log(`The server is running at http://localhost:${port}`);
});