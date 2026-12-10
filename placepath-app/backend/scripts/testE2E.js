import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const API_URL = 'http://localhost:5000/api';
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/placepath';

async function runTests() {
  console.log('====================================================');
  console.log('PLACEPATH FULL-STACK INTEGRATION TEST SUITE');
  console.log('====================================================\n');

  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`[PASS] ${message}`);
      passed++;
    } else {
      console.error(`[FAIL] ${message}`);
      failed++;
    }
  }

  // 1. Healthcheck
  try {
    const healthRes = await fetch(`${API_URL}/healthz`);
    const healthData = await healthRes.json();
    assert(healthRes.status === 200 && healthData.status === 'ok', '1. Backend health check returns 200 OK');
  } catch (err) {
    assert(false, `1. Backend health check failed: ${err.message}`);
  }

  // 2. Student Registration
  const testStudentId = `STU_${Date.now().toString().slice(-5)}`;
  const testEmail = `student_${Date.now()}@college.edu`;
  let studentToken = '';

  try {
    const regRes = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Rohan Sharma',
        studentId: testStudentId,
        email: testEmail,
        password: 'SecurePassword123',
        confirm: 'SecurePassword123',
        academicYear: '2nd Year',
        cgpa: 8.75,
        branch: 'Information Technology',
        role: 'student',
      }),
    });
    const regData = await regRes.json();
    studentToken = regData.token;
    assert(
      regRes.status === 201 && regData.success && regData.user.studentId === testStudentId,
      '2. Student registration persists record and returns 201 with JWT token'
    );
  } catch (err) {
    assert(false, `2. Student registration failed: ${err.message}`);
  }

  // 3. Duplicate Registration Prevention
  try {
    const dupRes = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Another Student',
        studentId: testStudentId,
        email: `other_${Date.now()}@college.edu`,
        password: 'SecurePassword123',
        academicYear: '2nd Year',
      }),
    });
    const dupData = await dupRes.json();
    assert(
      dupRes.status === 400 && dupData.error === 'That Student ID is already registered.',
      '3. Duplicate Student ID registration blocked with proper error notice'
    );
  } catch (err) {
    assert(false, `3. Duplicate Student ID check failed: ${err.message}`);
  }

  // 4. Verify Password Hashing in MongoDB directly
  try {
    await mongoose.connect(MONGODB_URI);
    const dbUser = await mongoose.connection.db.collection('users').findOne({ studentId: testStudentId });
    const isBcrypt = dbUser.password.startsWith('$2a$') || dbUser.password.startsWith('$2b$');
    const isNotPlaintext = !dbUser.password.includes('SecurePassword123');
    assert(isBcrypt && isNotPlaintext, '4. Password stored securely as bcrypt hash in MongoDB (no plaintext)');
    await mongoose.disconnect();
  } catch (err) {
    assert(false, `4. Direct MongoDB inspection failed: ${err.message}`);
  }

  // 5. Student Login with Student ID
  try {
    const loginRes = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        identifier: testStudentId,
        password: 'SecurePassword123',
        role: 'student',
      }),
    });
    const loginData = await loginRes.json();
    assert(
      loginRes.status === 200 && loginData.success && loginData.user.academicYear === '2nd Year',
      '5. Student login with Student ID succeeds and returns academic year (2nd Year)'
    );
  } catch (err) {
    assert(false, `5. Student login failed: ${err.message}`);
  }

  // 6. Student Login with Email
  try {
    const loginEmailRes = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        identifier: testEmail,
        password: 'SecurePassword123',
        role: 'student',
      }),
    });
    const loginEmailData = await loginEmailRes.json();
    assert(loginEmailRes.status === 200 && loginEmailData.success, '6. Student login with Email succeeds');
  } catch (err) {
    assert(false, `6. Student login with email failed: ${err.message}`);
  }

  // 7. Invalid Password Rejection
  try {
    const badLoginRes = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        identifier: testStudentId,
        password: 'IncorrectPassword',
        role: 'student',
      }),
    });
    const badLoginData = await badLoginRes.json();
    assert(
      badLoginRes.status === 401 && badLoginData.error === 'We could not match those student credentials.',
      '7. Invalid credentials rejected with 401 and reference error message'
    );
  } catch (err) {
    assert(false, `7. Invalid credentials test failed: ${err.message}`);
  }

  // 8. Admin Authentication
  try {
    const adminLoginRes = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        identifier: 'admin@placepath.com',
        password: 'Admin@123456',
        role: 'admin',
      }),
    });
    const adminData = await adminLoginRes.json();
    assert(
      adminLoginRes.status === 200 && adminData.success && adminData.user.role === 'admin',
      '8. Administrator login succeeds with role "admin"'
    );
  } catch (err) {
    assert(false, `8. Admin login failed: ${err.message}`);
  }

  // 9. Unauthorized Role Access Prevention (Student attempting admin login)
  try {
    const roleMismatchRes = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        identifier: testStudentId,
        password: 'SecurePassword123',
        role: 'admin',
      }),
    });
    const mismatchData = await roleMismatchRes.json();
    assert(
      roleMismatchRes.status === 403 && mismatchData.error.includes('administrator privileges'),
      '9. Role verification prevents student from accessing administrator privileges'
    );
  } catch (err) {
    assert(false, `9. Role mismatch check failed: ${err.message}`);
  }

  // 10. Profile Retrieval with Token (/api/auth/me)
  try {
    const meRes = await fetch(`${API_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${studentToken}` },
    });
    const meData = await meRes.json();
    assert(
      meRes.status === 200 && meData.success && meData.user.email === testEmail,
      '10. Protected endpoint /api/auth/me returns authenticated student profile'
    );
  } catch (err) {
    assert(false, `10. /api/auth/me failed: ${err.message}`);
  }

  // 11. Student Application Persistence in MongoDB
  try {
    const appRes = await fetch(`${API_URL}/users/applications`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${studentToken}`,
      },
      body: JSON.stringify({
        company: 'Google',
        role: 'Associate Software Engineer',
        salary: '₹28 LPA',
        status: 'Applied',
        notes: 'Submitted resume through campus placement portal',
      }),
    });
    const appData = await appRes.json();
    assert(
      appRes.status === 201 && appData.application.company === 'Google',
      '11. Application record persisted in MongoDB applications collection'
    );
  } catch (err) {
    assert(false, `11. Application persistence failed: ${err.message}`);
  }

  console.log('\n====================================================');
  console.log(`TEST RESULTS: ${passed} PASSED, ${failed} FAILED`);
  console.log('====================================================');

  process.exit(failed > 0 ? 1 : 0);
}

runTests().catch(err => {
  console.error('Test runner fatal error:', err);
  process.exit(1);
});
