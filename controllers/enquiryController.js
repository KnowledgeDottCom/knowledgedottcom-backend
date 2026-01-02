
const Enquiry = require('../models/Enquiry');

// Get all open enquiries
exports.getAllOpenEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find({ status: 'open' }).sort({ createdAt: -1 });
    res.json({ success: true, enquiries });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get student enquiries (TEST VERSION - no auth)
exports.getStudentEnquiries = async (req, res) => {
  try {
    // For testing, return all enquiries or empty array
    const enquiries = await Enquiry.find({}).sort({ createdAt: -1 });
    res.json({ 
      success: true, 
      message: 'Auth not implemented - returning all enquiries',
      enquiries 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get enquiry by ID
exports.getEnquiryById = async (req, res) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) {
      return res.status(404).json({ message: 'Enquiry not found' });
    }
    res.json({ success: true, enquiry });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create enquiry (TEST VERSION - no auth)
exports.createEnquiry = async (req, res) => {
  try {
    const { student, subject, message } = req.body;
    
    // For testing, allow direct student ID in request
    const newEnquiry = new Enquiry({
      student: student || 'test-student-id',
      subject,
      message,
      status: 'open'
    });
    
    const enquiry = await newEnquiry.save();
    res.status(201).json({ success: true, enquiry });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};


// Quick fix for createEnquiry - accept student ID from request
exports.createEnquiry = async (req, res) => {
  try {
    const { student, subject, message } = req.body;
    
    if (!student) {
      return res.status(400).json({ 
        success: false, 
        message: 'Student ID is required in request body' 
      });
    }
    
    const newEnquiry = new Enquiry({
      student: student,
      subject,
      message,
      status: 'open'
    });
    
    const enquiry = await newEnquiry.save();
    res.status(201).json({ success: true, enquiry });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
