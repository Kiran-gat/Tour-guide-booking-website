import express from 'express';
import Booking from '../models/item.mjs';

const router = express.Router();

// POST - Create a new booking
router.post('/', async (req, res) => {
    console.log(req.body);  // Log incoming data (remove in production)

    const { name, contact, address } = req.body;

    // Validate required fields
    if (!name || !contact || !address) {
        return res.status(400).json({ 
            message: 'All fields are required: name, contact, address.' 
        });
    }

    // Validate contact (Phone Number)
    const phoneRegex = /^\d{10}$/;  // Simple regex for 10-digit phone number
    if (!phoneRegex.test(contact)) {
        return res.status(400).json({
            message: 'Please enter a valid 10-digit phone number.',
        });
    }

    try {
        const newBooking = new Booking({
            name,
            contact,
            address,
        });

        const savedBooking = await newBooking.save();
        res.status(201).json({ 
            message: 'Booking added successfully.', 
            booking: savedBooking 
        });
    } catch (error) {
        console.error('Error adding booking:', error);
        res.status(500).json({ 
            message: 'Failed to add booking. Please try again later.', 
            error: error.message 
        });
    }
});

// GET - Get all bookings
router.get('/', async (req, res) => {
    try {
        const bookings = await Booking.find();
        res.status(200).json(bookings);
    } catch (error) {
        console.error('Error fetching bookings:', error);
        res.status(500).json({ message: 'Failed to fetch bookings.', error: error.message });
    }
});

// GET - Get a booking by ID
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    
    try {
        const booking = await Booking.findById(id);
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }
        res.status(200).json(booking);
    } catch (error) {
        console.error('Error fetching booking:', error);
        res.status(500).json({ message: 'Failed to fetch booking.', error: error.message });
    }
});

// PUT - Update a booking by ID
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { name, contact, address } = req.body;

    // Validate required fields
    if (!name || !contact || !address) {
        return res.status(400).json({ 
            message: 'All fields are required: name, contact, address.' 
        });
    }

    // Validate contact (Phone Number)
    const phoneRegex = /^\d{10}$/;  // Simple regex for 10-digit phone number
    if (!phoneRegex.test(contact)) {
        return res.status(400).json({
            message: 'Please enter a valid 10-digit phone number.',
        });
    }

    try {
        const updatedBooking = await Booking.findByIdAndUpdate(
            id,
            { name, contact, address },
            { new: true }  // Return the updated document
        );

        if (!updatedBooking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        res.status(200).json({ 
            message: 'Booking updated successfully.',
            booking: updatedBooking 
        });
    } catch (error) {
        console.error('Error updating booking:', error);
        res.status(500).json({ 
            message: 'Failed to update booking. Please try again later.', 
            error: error.message 
        });
    }
});

// DELETE - Delete a booking by ID
router.delete('/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const deletedBooking = await Booking.findByIdAndDelete(id);
        
        if (!deletedBooking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        res.status(200).json({
            message: 'Booking deleted successfully.',
            booking: deletedBooking,
        });
    } catch (error) {
        console.error('Error deleting booking:', error);
        res.status(500).json({
            message: 'Failed to delete booking. Please try again later.',
            error: error.message,
        });
    }
});

export default router;
