import Booking from "../models/item.mjs";

const addBooking = async (req, res) => {
    try {
        const { name, contact, address } = req.body;

        // Validate required fields
        if (!name || !contact || !address) {
            return res.status(400).json({ 
                error: 'All fields are required: name, contact, and address.' 
            });
        }

        const newBooking = new Booking({ name, contact, address });
        const savedBooking = await newBooking.save();

        res.status(201).json({ 
            message: 'Booking added successfully.', 
            booking: savedBooking 
        });
    } catch (error) {
        console.error('Error saving booking:', error);
        res.status(500).json({ 
            error: 'Failed to save booking. Please try again later.' 
        });
    }
};

export default addBooking;
