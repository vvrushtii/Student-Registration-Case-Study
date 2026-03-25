const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  courseCode: {
    type: String,
    required: [true, 'Course code is required'],
    unique: true,
    uppercase: true,
    trim: true
  },
  title: {
    type: String,
    required: [true, 'Course title is required'],
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  instructor: {
    type: String,
    required: [true, 'Instructor name is required'],
    trim: true
  },
  credits: {
    type: Number,
    required: true,
    min: 1,
    max: 6
  },
  department: {
    type: String,
    required: true,
    trim: true
  },
  maxCapacity: {
    type: Number,
    required: true,
    default: 30
  },
  enrolled: {
    type: Number,
    default: 0
  },
  schedule: {
    type: String,
    trim: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);
