const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const { protect } = require('../middleware/auth');

// GET /api/courses — get all courses
router.get('/', protect, async (req, res) => {
  try {
    const courses = await Course.find().sort({ department: 1, courseCode: 1 });
    res.json({ success: true, courses });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/courses/:id — get single course
router.get('/:id', protect, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ success: false, message: 'Course not found.' });
    res.json({ success: true, course });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/courses/seed — seed sample courses (dev only)
router.post('/seed', async (req, res) => {
  try {
    await Course.deleteMany({});
    const sampleCourses = [
      { courseCode: 'CS101', title: 'Introduction to Programming', description: 'Learn the fundamentals of programming using Python.', instructor: 'Dr. Priya Sharma', credits: 4, department: 'Computer Science', maxCapacity: 40, schedule: 'Mon/Wed 9:00–10:30 AM' },
      { courseCode: 'CS201', title: 'Data Structures & Algorithms', description: 'Arrays, linked lists, trees, graphs and sorting algorithms.', instructor: 'Prof. Rahul Mehta', credits: 4, department: 'Computer Science', maxCapacity: 35, schedule: 'Tue/Thu 11:00 AM–12:30 PM' },
      { courseCode: 'CS301', title: 'Database Management Systems', description: 'SQL, NoSQL, ER models and transaction management.', instructor: 'Dr. Anita Desai', credits: 3, department: 'Computer Science', maxCapacity: 30, schedule: 'Mon/Wed/Fri 2:00–3:00 PM' },
      { courseCode: 'CS401', title: 'Web Development', description: 'HTML, CSS, JavaScript, Node.js and React.', instructor: 'Prof. Kiran Patel', credits: 4, department: 'Computer Science', maxCapacity: 30, schedule: 'Tue/Thu 2:00–3:30 PM' },
      { courseCode: 'MATH101', title: 'Calculus I', description: 'Limits, derivatives and integration fundamentals.', instructor: 'Dr. Suresh Iyer', credits: 3, department: 'Mathematics', maxCapacity: 50, schedule: 'Mon/Wed/Fri 8:00–9:00 AM' },
      { courseCode: 'MATH201', title: 'Linear Algebra', description: 'Vectors, matrices, eigenvalues and linear transformations.', instructor: 'Prof. Meena Joshi', credits: 3, department: 'Mathematics', maxCapacity: 45, schedule: 'Tue/Thu 9:00–10:30 AM' },
      { courseCode: 'PHY101', title: 'Physics I — Mechanics', description: 'Kinematics, Newton\'s laws and conservation laws.', instructor: 'Dr. Vikram Nair', credits: 4, department: 'Physics', maxCapacity: 40, schedule: 'Mon/Wed 10:30 AM–12:00 PM' },
      { courseCode: 'ENG101', title: 'Technical Writing', description: 'Communication skills for engineers and scientists.', instructor: 'Prof. Deepa Reddy', credits: 2, department: 'English', maxCapacity: 40, schedule: 'Fri 10:00 AM–12:00 PM' },
    ];
    const courses = await Course.insertMany(sampleCourses);
    res.status(201).json({ success: true, message: `${courses.length} courses seeded successfully!`, courses });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
