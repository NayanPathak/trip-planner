const PackageAssignment = require('../models/PackageAssignment');
const Package = require('../models/Package');
const User = require('../models/User');

/**
 * @route   POST /api/assign-package
 * @desc    Assign a package to a user
 * @access  Private (Agent only)
 */
const assignPackage = async (req, res) => {
    try {
        const { userId, packageId } = req.body;

        // Validation
        if (!userId || !packageId) {
            return res.status(400).json({
                success: false,
                message: 'Please provide userId and packageId',
            });
        }

        // Check if user exists
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found',
            });
        }

        // Check if package exists
        const package = await Package.findById(packageId);
        if (!package) {
            return res.status(404).json({
                success: false,
                message: 'Package not found',
            });
        }

        // Check if the agent owns this package
        if (package.createdBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to assign this package',
            });
        }

        // Check if assignment already exists
        const existingAssignment = await PackageAssignment.findOne({
            userId,
            packageId,
        });

        if (existingAssignment) {
            return res.status(400).json({
                success: false,
                message: 'Package already assigned to this user',
            });
        }

        // Create assignment
        const assignment = await PackageAssignment.create({
            userId,
            packageId,
        });

        res.status(201).json({
            success: true,
            data: assignment,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server error while assigning package',
        });
    }
};

/**
 * @route   GET /api/assignments/users
 * @desc    Get all users created by the agent (for assignment purposes)
 * @access  Private (Agent only)
 */
const getUsersForAssignment = async (req, res) => {
    try {
        // Get all users with role 'user'
        const users = await User.find({ role: 'user' }).select('-password');

        res.json({
            success: true,
            data: users,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching users',
        });
    }
};

module.exports = {
    assignPackage,
    getUsersForAssignment,
};
