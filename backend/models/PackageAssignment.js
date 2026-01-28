const mongoose = require('mongoose');

/**
 * PackageAssignment Schema
 * Links users to packages assigned by agents
 * Tracks when the assignment was made
 */
const packageAssignmentSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        packageId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Package',
            required: true,
        },
        assignedAt: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: true,
    }
);

// Ensure a user can't be assigned the same package multiple times
packageAssignmentSchema.index({ userId: 1, packageId: 1 }, { unique: true });

module.exports = mongoose.model('PackageAssignment', packageAssignmentSchema);
