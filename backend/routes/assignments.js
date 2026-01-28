const express = require('express');
const {
    assignPackage,
    getUsersForAssignment,
} = require('../controllers/assignmentController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleAuth');

const router = express.Router();

/**
 * Assignment Routes
 */

// POST /api/assign-package - Assign package to user (agent only)
router.post('/', protect, authorize('agent'), assignPackage);

// GET /api/assignments/users - Get all users for assignment (agent only)
router.get('/users', protect, authorize('agent'), getUsersForAssignment);

module.exports = router;
