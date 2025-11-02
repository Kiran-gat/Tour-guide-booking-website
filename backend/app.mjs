import express from 'express';
import cors from 'cors'; // CORS middleware
import connectDB from './config/db.mjs'; // Corrected typo in function name: `connetDB` -> `connectDB`
import itemRoutes from './routes/itemRoutes.mjs';

const app = express();

// Middlewares
app.use(express.json()); // To parse JSON request bodies
app.use(cors()); // Enable CORS for all origins (you can customize it later)

// Connect to database
connectDB();

// Routes
app.use('/api/items/add', itemRoutes); // Your routes (e.g., /api/items)

// Error Handling Middleware (should be placed after routes)
app.use((err, req, res, next) => {
    console.error(err.stack);  // Log the error stack trace
    res.status(500).send({ message: 'Something went wrong!' });  // Send a generic error response
});

// Maintenance Mode Middleware (should be placed after routes)
// app.use(maintenanceMode); // Uncomment and configure as needed

// Start the server
app.listen(5000, () => {
    console.log('Server running at port 5000');
});
