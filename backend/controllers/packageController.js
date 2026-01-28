const Package = require('../models/Package');
const PackageAssignment = require('../models/PackageAssignment');

/**
 * @route   POST /api/packages
 * @desc    Create a new package
 * @access  Private (Agent only)
 */
const createPackage = async (req, res) => {
    try {
        const { title, cities, totalDays, itinerary } = req.body;

        // Validation
        if (!title || !cities || !totalDays) {
            return res.status(400).json({
                success: false,
                message: 'Please provide title, cities, and total days',
            });
        }

        // Create package
        const package = await Package.create({
            title,
            cities,
            totalDays,
            createdBy: req.user._id,
            itinerary: itinerary || [],
        });

        res.status(201).json({
            success: true,
            data: package,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server error while creating package',
        });
    }
};

/**
 * @route   PUT /api/packages/:id
 * @desc    Update a package
 * @access  Private (Agent only)
 */
const updatePackage = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, cities, totalDays, itinerary } = req.body;

        // Find package
        let package = await Package.findById(id);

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
                message: 'Not authorized to update this package',
            });
        }

        // Update package
        package = await Package.findByIdAndUpdate(
            id,
            {
                title,
                cities,
                totalDays,
                itinerary,
            },
            {
                new: true,
                runValidators: true,
            }
        );

        res.json({
            success: true,
            data: package,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server error while updating package',
        });
    }
};

/**
 * @route   GET /api/packages
 * @desc    Get all packages (agent) or assigned packages (user)
 * @access  Private
 */
const getPackages = async (req, res) => {
    try {
        let packages;

        if (req.user.role === 'agent') {
            // Agents see all packages they created
            packages = await Package.find({ createdBy: req.user._id }).sort({
                createdAt: -1,
            });
        } else {
            // Users see only assigned packages
            const assignments = await PackageAssignment.find({
                userId: req.user._id,
            }).populate('packageId');

            packages = assignments.map((assignment) => assignment.packageId);
        }

        res.json({
            success: true,
            data: packages,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching packages',
        });
    }
};

/**
 * @route   GET /api/packages/:id
 * @desc    Get a single package by ID
 * @access  Private
 */
const getPackageById = async (req, res) => {
    try {
        const { id } = req.params;

        const package = await Package.findById(id);

        if (!package) {
            return res.status(404).json({
                success: false,
                message: 'Package not found',
            });
        }

        // Check authorization
        if (req.user.role === 'agent') {
            // Agent can only view their own packages
            if (package.createdBy.toString() !== req.user._id.toString()) {
                return res.status(403).json({
                    success: false,
                    message: 'Not authorized to view this package',
                });
            }
        } else {
            // User can only view assigned packages
            const assignment = await PackageAssignment.findOne({
                userId: req.user._id,
                packageId: id,
            });

            if (!assignment) {
                return res.status(403).json({
                    success: false,
                    message: 'Package not assigned to you',
                });
            }
        }

        res.json({
            success: true,
            data: package,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching package',
        });
    }
};

module.exports = {
    createPackage,
    updatePackage,
    getPackages,
    getPackageById,
};
