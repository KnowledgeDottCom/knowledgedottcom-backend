
const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  enquiry: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Enquiry'
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  jobType: {
    type: String,
    enum: ['lesson', 'assignment', 'project', 'quiz', 'full-time', 'part-time', 'contract'],
    required: true
  },
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  postedByType: {
    type: String,
    enum: ['student', 'organization']
  },
  subject: {
    type: String,
    required: true
  },
  requirements: [String],
  preferredQualifications: [String],
  experienceRequired: Number,
  budget: {
    min: Number,
    max: Number,
    type: {
      type: String,
      enum: ['fixed', 'hourly', 'negotiable']
    }
  },
  location: {
    type: String,
    enum: ['remote', 'onsite', 'hybrid']
  },
  preferredGender: {
    type: String,
    enum: ['male', 'female', 'any']
  },
  status: {
    type: String,
    enum: ['open', 'in-progress', 'completed', 'closed', 'cancelled'],
    default: 'open'
  },
  applications: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Application'
  }],
  deadline: Date,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

jobSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Job', jobSchema);
