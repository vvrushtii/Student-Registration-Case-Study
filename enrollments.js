const express = require('express');
const router = express.Router();
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const { protect } = require('../middleware/auth');

// GET /api/enrollments/my — get current student's enrollments
router.get('/my', protect, async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.student._id, status: 'enrolled' })
      .populate('course', 'courseCode title instructor credits department schedule');
    res.json({ success: true, enrollments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/enrollments — enroll in a course
router.post('/', protect, async (req, res) => {
  try {
    const { courseId } = req.body;
    if (!courseId) return res.status(400).json({ success: false, message: 'Course ID is required.' });

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ success: false, message: 'Course not found.' });

    if (course.enrolled >= course.maxCapacity) {
      return res.status(400).json({ success: false, message: 'Course is full. No seats available.' });
    }

    const existing = await Enrollment.findOne({ student: req.student._id, course: courseId });
    if (existing && existing.status === 'enrolled') {
      return res.status(400).json({ success: false, message: 'You are already enrolled in this course.' });
    }

    if (existing && existing.status === 'dropped') {
      existing.status = 'enrolled';
      existing.enrolledAt = Date.now();
      await existing.save();
      await Course.findByIdAndUpdate(courseId, { $inc: { enrolled: 1 } });
      return res.json({ success: true, message: `Successfully re-enrolled in ${course.title}!` });
    }

    await Enrollment.create({ student: req.student._id, course: courseId });
    await Course.findByIdAndUpdate(courseId, { $inc: { enrolled: 1 } });

    res.status(201).json({ success: true, message: `Successfully enrolled in ${course.title}!` });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ success: false, message: 'Already enrolled in this course.' });
    }
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/enrollments/:courseId — drop a course
router.delete('/:courseId', protect, async (req, res) => {
  try {
    const enrollment = await Enrollment.findOne({
      student: req.student._id,
      course: req.params.courseId,
      status: 'enrolled'
    });
    if (!enrollment) {
      return res.status(404).json({ success: false, message: 'Enrollment not found.' });
    }

    enrollment.status = 'dropped';
    await enrollment.save();
    await Course.findByIdAndUpdate(req.params.courseId, { $inc: { enrolled: -1 } });

    res.json({ success: true, message: 'Course dropped successfully.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
