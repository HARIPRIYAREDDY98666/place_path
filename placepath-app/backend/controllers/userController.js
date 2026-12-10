import { User } from '../models/User.js';
import { Application } from '../models/Application.js';
import { QuizResult } from '../models/QuizResult.js';

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.status(200).json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Could not fetch user profile.' });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
export const updateUserProfile = async (req, res) => {
  try {
    const {
      fullName,
      academicYear,
      branch,
      college,
      cgpa,
      careerInterests,
      targetCompanies,
      placementGoal,
    } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found.' });
    }

    if (fullName) user.fullName = fullName.trim();
    if (academicYear) user.academicYear = academicYear;
    if (branch) user.branch = branch.trim();
    if (college) user.college = college.trim();
    if (cgpa !== undefined) user.cgpa = Number(cgpa);
    if (careerInterests) user.careerInterests = careerInterests;
    if (targetCompanies) user.targetCompanies = targetCompanies;
    if (placementGoal) user.placementGoal = placementGoal;

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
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
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Could not update profile.' });
  }
};

// @desc    Get user applications
// @route   GET /api/users/applications
// @access  Private
export const getUserApplications = async (req, res) => {
  try {
    const applications = await Application.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, applications });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Could not fetch applications.' });
  }
};

// @desc    Add new application
// @route   POST /api/users/applications
// @access  Private
export const addApplication = async (req, res) => {
  try {
    const { company, role, status, dateApplied, salary, notes } = req.body;
    if (!company || !role) {
      return res.status(400).json({ success: false, error: 'Company and role are required.' });
    }

    const application = await Application.create({
      userId: req.user._id,
      company: company.trim(),
      role: role.trim(),
      status: status || 'Applied',
      dateApplied: dateApplied || new Date().toISOString().split('T')[0],
      salary: salary || '',
      notes: notes || '',
    });

    res.status(201).json({ success: true, application });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Could not create application.' });
  }
};

// @desc    Update application status
// @route   PUT /api/users/applications/:id
// @access  Private
export const updateApplication = async (req, res) => {
  try {
    const { status, notes, salary } = req.body;
    const application = await Application.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!application) {
      return res.status(404).json({ success: false, error: 'Application not found.' });
    }

    if (status) application.status = status;
    if (notes !== undefined) application.notes = notes;
    if (salary !== undefined) application.salary = salary;

    await application.save();
    res.status(200).json({ success: true, application });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Could not update application.' });
  }
};

// @desc    Get student dashboard data
// @route   GET /api/users/dashboard
// @access  Private
export const getDashboardData = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    const applications = await Application.find({ userId: req.user._id }).sort({ createdAt: -1 });
    const quizResults = await QuizResult.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(10);

    res.status(200).json({
      success: true,
      dashboard: {
        user,
        applications,
        quizResults,
        streak: user.streak,
        level: user.level,
        xp: user.xp,
        readinessScore: user.readinessScore,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Could not fetch dashboard data.' });
  }
};
