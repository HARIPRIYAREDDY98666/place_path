import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { User } from '../models/User.js';

dotenv.config();

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/placepath';
const adminEmail = (process.env.ADMIN_DEFAULT_EMAIL || 'admin@placepath.com').toLowerCase();
const adminPassword = process.env.ADMIN_DEFAULT_PASSWORD || 'Admin@123456';
const adminId = process.env.ADMIN_DEFAULT_ID || 'ADMIN01';

async function seedAdmin() {
  try {
    await mongoose.connect(uri);
    console.log('[Seed] Connected to MongoDB');

    const existingAdmin = await User.findOne({
      $or: [{ email: adminEmail }, { studentId: adminId }, { role: 'admin' }],
    });

    if (existingAdmin) {
      console.log(`[Seed] Administrator account already exists: ${existingAdmin.email} (ID: ${existingAdmin.studentId || existingAdmin._id})`);
      process.exit(0);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(adminPassword, salt);

    const newAdmin = await User.create({
      fullName: 'System Administrator',
      studentId: adminId,
      email: adminEmail,
      password: hashedPassword,
      role: 'admin',
      college: 'PlacePath Central Campus',
      branch: 'Administration',
      academicYear: '4th Year',
      cgpa: 10.0,
    });

    console.log(`[Seed] Admin successfully created!`);
    console.log(`  Email: ${newAdmin.email}`);
    console.log(`  Admin ID: ${newAdmin.studentId}`);
    console.log(`  Role: ${newAdmin.role}`);
    process.exit(0);
  } catch (error) {
    console.error('[Seed Error]:', error);
    process.exit(1);
  }
}

seedAdmin();
