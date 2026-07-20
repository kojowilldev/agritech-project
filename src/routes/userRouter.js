const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Handles POST requests to register users (farmers or buyers)
router.post('/',userController.registerUser);

module.exports = router;