const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  enquiryType: {
    type: String,
    enum: ['lesson', 'assignment', 'project', 'quiz', 'general'],
    required: true
  },
  subject: {
    type: String,
    required: true
  },
  educationLevel: {
    type: String,
    enum: ['primary', 'secondary', 'high-school', 'undergraduate', 'graduate', 'professional']
  },
  boardType: {
    type: String,
    enum: ['cie', 'ib', 'ap', 'edexcel-ial', 'aqa', 'edexcel', 'ocr-a', 'ocr-b', 'wjec', 'ocr-mei', 'other']
  },
  preferredGender: {
    type: String,
    enum: ['male', 'female', 'any']
  },
  preferredMode: {
    type: String,
    enum: ['online', 'offline', 'both']
  },
  budget: Number,
  deadline: Date,
  location: String,
  status: {
    type: String,
    enum: ['pending', 'open', 'assigned', 'completed', 'cancelled'],
    default: 'pending'
  },
  files: [{
    filename: String,
    url: String,
    size: Number
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

enquirySchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Enquiry', enquirySchema);
