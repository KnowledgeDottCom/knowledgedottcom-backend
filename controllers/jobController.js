const Job = require('../models/Job');
const Enquiry = require('../models/Enquiry');

// Get all jobs (with filters for teachers)
exports.getAllJobs = async (req, res) => {
  try {
    const {
      subject,
      jobType,
      location,
      minBudget,
      maxBudget,
      status = 'open',
      page = 1,
      limit = 10
    } = req.query;

    const filter = { status };

    if (subject) filter.subject = { $regex: subject, $options: 'i' };
    if (jobType) filter.jobType = jobType;
    if (location) filter.location = location;
    
    if (minBudget || maxBudget) {
      filter['budget.min'] = {};
      if (minBudget) filter['budget.min'].$gte = Number(minBudget);
      if (maxBudget) filter['budget.max'].$lte = Number(maxBudget);
    }

    const jobs = await Job.find(filter)
      .populate('enquiry', 'title description preferredGender preferredMode')
      .populate('postedBy', 'name email')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Job.countDocuments(filter);

    res.json({
      success: true,
      jobs,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get job by ID
exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate({
        path: 'enquiry',
        populate: {
          path: 'student',
          select: 'name email country'
        }
      })
      .populate('postedBy', 'name email country')
      .populate({
        path: 'applications',
        populate: {
          path: 'applicant',
          select: 'name email qualifications experience'
        }
      });

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.json({ success: true, job });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create job from organization
exports.createOrganizationJob = async (req, res) => {
  try {
    const {
      title,
      description,
      jobType,
      subject,
      requirements,
      preferredQualifications,
      experienceRequired,
      budget,
      location,
      preferredGender,
      deadline
    } = req.body;

    const job = new Job({
      title,
      description,
      jobType,
      postedBy: req.user.id,
      postedByType: 'organization',
      subject,
      requirements: requirements || [],
      preferredQualifications: preferredQualifications || [],
      experienceRequired: experienceRequired || 0,
      budget: {
        min: budget?.min || 0,
        max: budget?.max || 0,
        type: budget?.type || 'negotiable'
      },
      location: location || 'remote',
      preferredGender: preferredGender || 'any',
      deadline,
      status: 'open'
    });

    await job.save();

    res.status(201).json({
      success: true,
      message: 'Job posted successfully',
      job
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update job status
exports.updateJobStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    const job = await Job.findById(req.params.id);
    
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    job.status = status;
    await job.save();

    res.json({ success: true, message: 'Job status updated', job });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
