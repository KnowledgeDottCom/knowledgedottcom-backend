const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');

// Get all jobs with filters (for Teachers)
router.get('/', jobController.getAllJobs);

// Get single job by ID
router.get('/:id', jobController.getJobById);

// Create job from organization
router.post('/organization', jobController.createOrganizationJob);

// Update job status
router.put('/:id/status', jobController.updateJobStatus);

module.exports = router;
