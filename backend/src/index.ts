import express from 'express';
import mongoose from 'mongoose';
import router from './Routes';

const app = express();
//const router = express.Router();
const port = 3000;
app.use(express.json());

const mongoUrl = process.env.MONGO_URL || 'mongodb://blabla:password@localhost:27017/?authSource=admin';

mongoose.connect(mongoUrl)
    .then(() => console.log("Database connected!")).
catch(error => {
  console.log("MongoDB Verbindung fehlgeschlagen:", error);
});


app.use("/", router)



app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

app.use("/", router)

const mongoUrl = process.env.MONGO_URL || 'mongodb://blabla:password@mongodb:27017/?authSource=admin';

mongoose.connect(mongoUrl)
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB:', err);
  });