const jwt = require('jsonwebtoken');
const Student = require('../models/Student');

const JWT_SECRET = 'student_reg_secret_key_2024';

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized. Please log in.' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.student = await Student.findById(decoded.id).select('-password');
    if (!req.student) {
      return res.status(401).json({ success: false, message: 'Student not found.' });
    }
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid token.' });
  }
};

module.exports = { protect, JWT_SECRET };
