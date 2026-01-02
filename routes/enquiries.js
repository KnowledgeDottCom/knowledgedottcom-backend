const express = require('express');
const router = express.Router();
const enquiryController = require('../controllers/enquiryController');

// GET /api/enquiries - List all enquiries
router.get('/', enquiryController.getAllOpenEnquiries);

// Create new enquiry (Student)
router.post('/', enquiryController.createEnquiry);

// Get all enquiries for logged in student
router.get('/my-enquiries', enquiryController.getStudentEnquiries);

// Get all open enquiries (for Teachers to browse)
router.get('/open', enquiryController.getAllOpenEnquiries);

// Get single enquiry by ID
router.get('/:id', enquiryController.getEnquiryById);

module.exports = router;
