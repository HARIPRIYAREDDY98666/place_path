import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
    },
    studentId: {
      type: String,
      trim: true,
      index: true,
      sparse: true,
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false, // Omit from default queries
    },
    role: {
      type: String,
      enum: ['student', 'admin', 'tpo', 'recruiter'],
      default: 'student',
    },
    academicYear: {
      type: String,
      enum: ['1st Year', '2nd Year', '3rd Year', '4th Year'],
      default: '3rd Year',
    },
    branch: {
      type: String,
      default: 'Computer Science & Engineering',
      trim: true,
    },
    college: {
      type: String,
      default: 'National Institute of Technology',
      trim: true,
    },
    cgpa: {
      type: Number,
      min: [0, 'CGPA cannot be below 0'],
      max: [10, 'CGPA cannot exceed 10'],
      default: 8.0,
    },
    careerInterests: {
      type: [String],
      default: ['Software Development'],
    },
    targetCompanies: {
      type: [String],
      default: ['Infosys', 'TCS', 'Google'],
    },
    placementGoal: {
      type: String,
      default: 'Product company',
    },
    readinessScore: {
      type: Number,
      default: 75,
    },
    codingScore: {
      type: Number,
      default: 80,
    },
    aptitudeScore: {
      type: Number,
      default: 75,
    },
    interviewScore: {
      type: Number,
      default: 75,
    },
    resumeScore: {
      type: Number,
      default: 80,
    },
    xp: {
      type: Number,
      default: 100,
    },
    level: {
      type: Number,
      default: 1,
    },
    streak: {
      type: Number,
      default: 1,
    },
    lastActiveDate: {
      type: String,
      default: () => new Date().toISOString().split('T')[0],
    },
    bookmarks: {
      companies: { type: [String], default: [] },
      resources: { type: [String], default: [] },
      jobs: { type: [String], default: [] },
    },
    completedTasks: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

export const User = mongoose.model('User', userSchema);
