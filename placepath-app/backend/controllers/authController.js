import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role, email: user.email },
    process.env.JWT_SECRET || 'placepath_jwt_secret_dev_key_2026_production_ready',
    { expiresIn: '7d' }
  );
};

// @desc    Register a new student
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res) => {
  try {
    const {
      fullName,
      studentId,
      email,
      password,
      confirm,
      academicYear,
      cgpa,
      branch,
      college,
      role = 'student',
    } = req.body;

    // Field-level validation
    if (!fullName || !fullName.trim()) {
      return res.status(400).json({ success: false, error: 'Full name is required.' });
    }

    if (!email || !email.trim()) {
      return res.status(400).json({ success: false, error: 'Email address is required.' });
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({ success: false, error: 'Please enter a valid email address.' });
    }

    if (!password) {
      return res.status(400).json({ success: false, error: 'Password is required.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ success: false, error: 'Password must be at least 6 characters long.' });
    }

    if (confirm && password !== confirm) {
      return res.status(400).json({ success: false, error: 'Passwords do not match.' });
    }

    if (role === 'student' && (!studentId || !studentId.trim())) {
      return res.status(400).json({ success: false, error: 'Student ID is required.' });
    }

    // Check duplicate email
    const existingEmail = await User.findOne({ email: email.trim().toLowerCase() });
    if (existingEmail) {
      return res.status(400).json({ success: false, error: 'That email is already registered.' });
    }

    // Check duplicate Student ID if provided
    if (studentId && studentId.trim()) {
      const existingStudentId = await User.findOne({ studentId: studentId.trim() });
      if (existingStudentId) {
        return res.status(400).json({ success: false, error: 'That Student ID is already registered.' });
      }
    }

    // Validate CGPA if provided
    let parsedCgpa = 8.0;
    if (cgpa !== undefined && cgpa !== null && cgpa !== '') {
      parsedCgpa = Number(cgpa);
      if (isNaN(parsedCgpa) || parsedCgpa < 0 || parsedCgpa > 10) {
        return res.status(400).json({ success: false, error: 'CGPA must be a number between 0 and 10.' });
      }
    }

    // Hash password with bcryptjs
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user record in MongoDB
    const user = await User.create({
      fullName: fullName.trim(),
      studentId: studentId ? studentId.trim() : undefined,
      email: email.trim().toLowerCase(),
      password: hashedPassword,
      role: role || 'student',
      academicYear: academicYear || '3rd Year',
      branch: branch ? branch.trim() : 'Computer Science & Engineering',
      college: college ? college.trim() : 'National Institute of Technology',
      cgpa: parsedCgpa,
    });

    const token = generateToken(user);

    return res.status(201).json({
      success: true,
      message: 'Registration successful!',
      token,
      user: {
        id: user._id,
        _id: user._id,
        name: user.fullName,
        fullName: user.fullName,
        studentId: user.studentId,
        email: user.email,
        role: user.role,
        academicYear: user.academicYear,
        branch: user.branch,
        college: user.college,
        cgpa: user.cgpa,
      },
    });
  } catch (error) {
    console.error('[Register Error]:', error);
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern || {})[0];
      if (field === 'studentId') {
        return res.status(400).json({ success: false, error: 'That Student ID is already registered.' });
      }
      return res.status(400).json({ success: false, error: 'That email is already registered.' });
    }
    return res.status(500).json({ success: false, error: 'We could not save your registration. Please try again.' });
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res) => {
  try {
    const { identifier, password, role } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({
        success: false,
        error: 'Please enter both your Student/Admin ID (or Email) and password.',
      });
    }

    const trimmedIdentifier = identifier.trim();

    // Query user by email (lowercase) or studentId (exact match)
    const user = await User.findOne({
      $or: [
        { email: trimmedIdentifier.toLowerCase() },
        { studentId: trimmedIdentifier },
      ],
    }).select('+password');

    if (!user) {
      const errMsg = role === 'admin'
        ? 'Invalid administrator credentials.'
        : 'We could not match those student credentials.';
      return res.status(401).json({ success: false, error: errMsg });
    }

    // Role check: if login UI selected admin, ensure user is actually an admin
    if (role === 'admin' && user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Access denied. This account does not have administrator privileges.',
      });
    }

    // Compare hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      const errMsg = role === 'admin'
        ? 'Invalid administrator credentials.'
        : 'We could not match those student credentials.';
      return res.status(401).json({ success: false, error: errMsg });
    }

    const token = generateToken(user);

    return res.status(200).json({
      success: true,
      message: 'Login successful!',
      token,
      user: {
        id: user._id,
        _id: user._id,
        name: user.fullName,
        fullName: user.fullName,
        studentId: user.studentId,
        email: user.email,
        role: user.role,
        academicYear: user.academicYear,
        branch: user.branch,
        college: user.college,
        cgpa: user.cgpa,
        careerInterests: user.careerInterests,
        placementGoal: user.placementGoal,
        streak: user.streak,
        xp: user.xp,
        level: user.level,
        readinessScore: user.readinessScore,
      },
    });
  } catch (error) {
    console.error('[Login Error]:', error);
    return res.status(500).json({
      success: false,
      error: 'An internal server error occurred while signing in. Please try again.',
    });
  }
};

// @desc    Get currently logged in user
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found.' });
    }

    return res.status(200).json({
      success: true,
      user: {
        id: user._id,
        _id: user._id,
        name: user.fullName,
        fullName: user.fullName,
        studentId: user.studentId,
        email: user.email,
        role: user.role,
        academicYear: user.academicYear,
        branch: user.branch,
        college: user.college,
        cgpa: user.cgpa,
        careerInterests: user.careerInterests,
        targetCompanies: user.targetCompanies,
        placementGoal: user.placementGoal,
        streak: user.streak,
        xp: user.xp,
        level: user.level,
        readinessScore: user.readinessScore,
      },
    });
  } catch (error) {
    console.error('[GetMe Error]:', error);
    return res.status(500).json({ success: false, error: 'Failed to retrieve profile data.' });
  }
};

// @desc    Logout user / invalidate session
// @route   POST /api/auth/logout
// @access  Public
export const logout = async (_req, res) => {
  return res.status(200).json({
    success: true,
    message: 'Logged out successfully.',
  });
};
