const express = require('express');
const bodyParser = require('body-parser');
import mongoose from 'mongoose';
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(bodyParser.json());

app.use(cors());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/TestDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.log(err));

// Define a schema and model
const DataSchema = new mongoose.Schema({
  name: String,
  contact: String,
  address:String
});

const DataModel = mongoose.model('Data', DataSchema);

// API endpoint to handle form submission
app.post('/submit', async (req, res) => {
  try {
    const { name, email } = req.body;
    const newData = new DataModel({ name, email });
    await newData.save();
    res.status(201).send('Data saved successfully');
  } catch (err) {
    res.status(500).send('Error saving data');
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});