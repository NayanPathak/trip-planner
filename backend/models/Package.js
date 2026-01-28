const mongoose = require('mongoose');

/**
 * Package Schema
 * Stores travel package information with day-wise itinerary
 * Each day contains hotel, taxi, places to visit, and images
 */
const packageSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Please provide a package title'],
            trim: true,
        },
        cities: {
            type: [String],
            required: [true, 'Please provide cities covered'],
        },
        totalDays: {
            type: Number,
            required: [true, 'Please provide total number of days'],
            min: 1,
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        itinerary: [
            {
                dayNumber: {
                    type: Number,
                    required: true,
                },
                hotel: {
                    name: String,
                    address: String,
                    checkInTime: String,
                },
                taxi: {
                    pickupLocation: String,
                    pickupTime: String,
                    vehicleType: String,
                },
                placesToVisit: [
                    {
                        name: String,
                        description: String,
                        visitTime: String,
                    },
                ],
                images: [String], // Array of image URLs
            },
        ],
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Package', packageSchema);
