const express = require('express');
const {
    createPackage,
    updatePackage,
    getPackages,
    getPackageById,
} = require('../controllers/packageController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleAuth');

const router = express.Router();

/**
 * Package Routes
 */

// POST /api/packages - Create new package (agent only)
router.post('/', protect, authorize('agent'), createPackage);

// PUT /api/packages/:id - Update package (agent only)
router.put('/:id', protect, authorize('agent'), updatePackage);

// GET /api/packages - Get all packages (role-based filtering)
router.get('/', protect, getPackages);

// GET /api/packages/:id - Get single package by ID
router.get('/:id', protect, getPackageById);

module.exports = router;
