import express from 'express';
import mongoose from 'mongoose';
const router = require("./Routes")

const app = express();
//const router = express.Router();
const port = 3000;
app.use(express.json());

const mongoUrl = process.env.MONGO_URL || 'mongodb://blabla:password@localhost:27017/?authSource=admin';

mongoose.connect(mongoUrl)
    .then(() => console.log("Database connected!")).
catch(error => {
  console.error(error)
});


app.use("/", router)

app.get('/', (_req, res) => {
  res.send('Hello, Digital Wardrobe!');
});


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
