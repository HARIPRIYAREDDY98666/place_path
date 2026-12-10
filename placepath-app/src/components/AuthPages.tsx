import React, { useState } from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import type { AcademicYear } from '../types';
import {
  GraduationCap,
  ShieldCheck,
  Eye,
  EyeOff,
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  X,
  AlertCircle,
  KeyRound,
  User,
  Sparkles,
} from 'lucide-react';

interface AuthPagesProps {
  mode: 'login' | 'register' | 'forgot-password' | 'reset-password';
  setCurrentTab: (tab: string, subParam?: string) => void;
}

export const AuthPages: React.FC<AuthPagesProps> = ({ mode, setCurrentTab }) => {
  const { loginWithApi, registerWithApi } = usePlacePath();

  // Role toggle: 'student' or 'admin'
  const [role, setRole] = useState<'student' | 'admin'>('student');

  // Password visibility toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Loading state
  const [isLoading, setIsLoading] = useState(false);

  // Toast notice state
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Login form state
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  // Register form state
  const [regFullName, setRegFullName] = useState('');
  const [regId, setRegId] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [regYear, setRegYear] = useState<AcademicYear>('1st Year');
  const [regCgpa, setRegCgpa] = useState('');
  const [regBranch, setRegBranch] = useState('Computer Science');

  // Forgot password state
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  // Year mapping for redirection
  const yearRouteMap: Record<string, string> = {
    '1st Year': 'student/first-year',
    '2nd Year': 'student/second-year',
    '3rd Year': 'student/third-year',
    '4th Year': 'student/fourth-year',
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginIdentifier.trim() || !loginPassword) {
      setNotice({
        type: 'error',
        text: 'Please enter your ID/Email and password.',
      });
      return;
    }

    setIsLoading(true);
    setNotice(null);

    const res = await loginWithApi(loginIdentifier, loginPassword, role, rememberMe);
    setIsLoading(false);

    if (res.success && res.user) {
      setNotice({
        type: 'success',
        text: role === 'admin' ? 'Admin login successful!' : 'Login successful!',
      });

      window.setTimeout(() => {
        if (res.user.role === 'admin' || role === 'admin') {
          setCurrentTab('admin');
        } else {
          const userYear = res.user.academicYear || '3rd Year';
          const targetTab = yearRouteMap[userYear] || 'dashboard';
          setCurrentTab(targetTab);
        }
      }, 600);
    } else {
      setNotice({
        type: 'error',
        text: res.error || (role === 'admin'
          ? 'Invalid administrator credentials.'
          : 'We could not match those student credentials.'),
      });
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!regFullName.trim()) {
      setNotice({ type: 'error', text: 'Full name is required.' });
      return;
    }

    if (role === 'student' && !regId.trim()) {
      setNotice({ type: 'error', text: 'Student ID is required.' });
      return;
    }

    if (!regEmail.trim()) {
      setNotice({ type: 'error', text: 'Email address is required.' });
      return;
    }

    if (regPassword.length < 6) {
      setNotice({ type: 'error', text: 'Password must be at least 6 characters long.' });
      return;
    }

    if (regPassword !== regConfirm) {
      setNotice({ type: 'error', text: 'Passwords do not match.' });
      return;
    }

    setIsLoading(true);
    setNotice(null);

    const payload = {
      fullName: regFullName,
      studentId: regId.trim(),
      email: regEmail.trim(),
      password: regPassword,
      confirm: regConfirm,
      academicYear: regYear,
      cgpa: regCgpa ? Number(regCgpa) : undefined,
      branch: regBranch,
      role,
    };

    const res = await registerWithApi(payload);
    setIsLoading(false);

    if (res.success) {
      setNotice({
        type: 'success',
        text: 'Registration successful!',
      });
      window.setTimeout(() => {
        setCurrentTab('login');
      }, 700);
    } else {
      setNotice({
        type: 'error',
        text: res.error || 'We could not save your registration. Please try again.',
      });
    }
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setForgotSent(true);
  };

  return (
    <div className="w-full">
      {/* Toast Notice */}
      {notice && (
        <div className={`auth-toast ${notice.type}`}>
          {notice.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
          )}
          <span>{notice.text}</span>
          <button onClick={() => setNotice(null)} aria-label="Close notification">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* LOGIN VIEW */}
      {mode === 'login' && (
        <main className="auth-page login-page">
          {/* Left Brand Panel */}
          <div className="auth-intro">
            <div className="auth-art login-art">
              <div className="login-window">
                <div className="window-top">
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
                <div className="window-body">
                  <div className="window-avatar">
                    <User className="w-5 h-5" />
                  </div>
                  <span></span>
                  <span></span>
                  <span className="short"></span>
                </div>
              </div>
              <div className="login-check">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="login-spark">
                <Sparkles className="w-5 h-5 text-emerald-500" />
              </div>
            </div>

            <span className="eyebrow blue-eyebrow">WELCOME BACK</span>
            <h2>Your goals are closer than they feel.</h2>
            <p>Pick up where you left off and keep moving toward the opportunity you want.</p>
          </div>

          {/* Right Auth Card */}
          <div className="auth-card login-card">
            <div className="mobile-brand">
              <GraduationCap className="w-6 h-6 text-[#FF4F87]" />
              <span>PlacePath</span>
            </div>

            <div className="form-heading">
              <span className="step-label">YOUR ACCOUNT</span>
              <h1>Welcome back to PlacePath</h1>
              <p>Log in to continue your preparation journey.</p>
            </div>

            {/* Role Switch: Student / Admin */}
            <div className="role-switch">
              <button
                type="button"
                className={role === 'student' ? 'active' : ''}
                onClick={() => {
                  setRole('student');
                  setNotice(null);
                }}
              >
                <GraduationCap className="w-4 h-4" />
                <span>Student</span>
              </button>
              <button
                type="button"
                className={role === 'admin' ? 'active' : ''}
                onClick={() => {
                  setRole('admin');
                  setNotice(null);
                }}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin</span>
              </button>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLoginSubmit} className="login-form">
              <label className="field">
                <span>{role === 'student' ? 'Student ID / Email' : 'Admin ID / Email'}</span>
                <div className="input-wrap">
                  <input
                    required
                    type="text"
                    placeholder={
                      role === 'student' ? 'Enter your ID or email' : 'Enter your admin ID or email'
                    }
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                  />
                </div>
              </label>

              <label className="field">
                <span>Password</span>
                <div className="input-wrap">
                  <input
                    required
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="input-icon"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </label>

              <div className="login-options">
                <label className="check-label">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={() => setRememberMe(!rememberMe)}
                  />
                  <span>Remember me</span>
                </label>
                <button
                  type="button"
                  className="link-button"
                  onClick={() => setCurrentTab('forgot-password')}
                >
                  Forgot password?
                </button>
              </div>

              <button type="submit" className="primary-button full" disabled={isLoading}>
                {isLoading ? (
                  <span>Signing in...</span>
                ) : (
                  <>
                    <span>Login</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <p className="form-footer">
              Don't have an account?{' '}
              <button type="button" onClick={() => setCurrentTab('register')}>
                Register
              </button>
            </p>

            {notice?.type === 'error' && (
              <p className="inline-error">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{notice.text}</span>
              </p>
            )}
          </div>
        </main>
      )}

      {/* REGISTRATION VIEW */}
      {mode === 'register' && (
        <main className="auth-page">
          {/* Left Brand Panel */}
          <div className="auth-intro">
            <div className="auth-art register-art">
              <div className="art-circle">
                <GraduationCap className="w-12 h-12" />
              </div>
              <span className="art-chip chip-one">Learn</span>
              <span className="art-chip chip-two">Grow</span>
              <span className="art-chip chip-three">Achieve</span>
            </div>

            <span className="eyebrow blue-eyebrow">START YOUR JOURNEY</span>
            <h2>A clearer path to your career starts here.</h2>
            <p>Create your account and get a preparation experience that grows with you.</p>
          </div>

          {/* Right Auth Card */}
          <div className="auth-card">
            <div className="mobile-brand">
              <GraduationCap className="w-6 h-6 text-[#FF4F87]" />
              <span>PlacePath</span>
            </div>

            <div className="form-heading">
              <span className="step-label">
                01 <i></i> ACCOUNT SETUP
              </span>
              <h1>Create your PlacePath account</h1>
              <p>Tell us a little about yourself to personalize your path.</p>
            </div>

            {/* Role Switch */}
            <div className="role-switch">
              <button
                type="button"
                className={role === 'student' ? 'active' : ''}
                onClick={() => {
                  setRole('student');
                  setNotice(null);
                }}
              >
                <GraduationCap className="w-4 h-4" />
                <span>Student</span>
              </button>
              <button
                type="button"
                className={role === 'admin' ? 'active' : ''}
                onClick={() => {
                  setRole('admin');
                  setNotice(null);
                }}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin</span>
              </button>
            </div>

            {/* Registration Form */}
            <form onSubmit={handleRegisterSubmit} className="form-grid">
              <label className="field">
                <span>Full name</span>
                <div className="input-wrap">
                  <input
                    required
                    type="text"
                    placeholder="e.g. Aisha Khan"
                    value={regFullName}
                    onChange={(e) => setRegFullName(e.target.value)}
                  />
                </div>
              </label>

              <label className="field">
                <span>{role === 'student' ? 'Student ID' : 'Admin ID'}</span>
                <div className="input-wrap">
                  <input
                    required
                    type="text"
                    placeholder={role === 'student' ? 'e.g. 22CS104' : 'Enter your admin ID'}
                    value={regId}
                    onChange={(e) => setRegId(e.target.value)}
                  />
                </div>
              </label>

              <label className="field">
                <span>Email address</span>
                <div className="input-wrap">
                  <input
                    required
                    type="email"
                    placeholder="you@example.com"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                  />
                </div>
              </label>

              <label className="field">
                <span>Password</span>
                <div className="input-wrap">
                  <input
                    required
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Create a password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="input-icon"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </label>

              <label className="field">
                <span>Confirm password</span>
                <div className="input-wrap">
                  <input
                    required
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Repeat your password"
                    value={regConfirm}
                    onChange={(e) => setRegConfirm(e.target.value)}
                  />
                  <button
                    type="button"
                    className="input-icon"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </label>

              {role === 'student' && (
                <>
                  <label className="field">
                    <span>Academic year</span>
                    <div className="input-wrap">
                      <select
                        required
                        value={regYear}
                        onChange={(e) => setRegYear(e.target.value as AcademicYear)}
                      >
                        <option value="1st Year">1st Year</option>
                        <option value="2nd Year">2nd Year</option>
                        <option value="3rd Year">3rd Year</option>
                        <option value="4th Year">4th Year</option>
                      </select>
                      <ChevronDown className="select-icon w-4 h-4" />
                    </div>
                  </label>

                  <label className="field">
                    <span>CGPA</span>
                    <div className="input-wrap">
                      <input
                        type="number"
                        min="0"
                        max="10"
                        step="0.01"
                        placeholder="e.g. 8.4"
                        value={regCgpa}
                        onChange={(e) => setRegCgpa(e.target.value)}
                      />
                    </div>
                  </label>

                  <label className="field">
                    <span>Branch</span>
                    <div className="input-wrap">
                      <input
                        placeholder="e.g. Computer Science"
                        value={regBranch}
                        onChange={(e) => setRegBranch(e.target.value)}
                      />
                    </div>
                  </label>
                </>
              )}

              {regPassword && regConfirm && regPassword !== regConfirm && (
                <p className="field-error">Passwords do not match.</p>
              )}

              <button
                type="submit"
                className="primary-button full"
                disabled={isLoading || !!(regPassword && regConfirm && regPassword !== regConfirm)}
              >
                {isLoading ? (
                  <span>Creating account...</span>
                ) : (
                  <>
                    <span>Register</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <p className="form-footer">
              Already have an account?{' '}
              <button type="button" onClick={() => setCurrentTab('login')}>
                Login
              </button>
            </p>

            {notice?.type === 'error' && (
              <p className="inline-error">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{notice.text}</span>
              </p>
            )}
          </div>
        </main>
      )}

      {/* FORGOT PASSWORD VIEW */}
      {mode === 'forgot-password' && (
        <main className="simple-page">
          <div className="simple-card">
            <div className="simple-icon">
              <KeyRound className="w-6 h-6" />
            </div>
            <span className="eyebrow blue-eyebrow">ACCOUNT RECOVERY</span>
            <h1>Reset your password</h1>
            <p>
              Enter the email connected to your PlacePath account and we'll send reset instructions.
            </p>

            {forgotSent ? (
              <div className="reset-success">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  <strong>Password reset instructions have been sent to your email.</strong>
                </div>
                <button
                  type="button"
                  className="primary-button full"
                  onClick={() => setCurrentTab('login')}
                >
                  Back to Login
                </button>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                <label className="field">
                  <span>Email address</span>
                  <div className="input-wrap">
                    <input
                      required
                      type="email"
                      placeholder="you@example.com"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                    />
                  </div>
                </label>

                <button type="submit" className="primary-button full">
                  <span>Send reset link</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  className="back-link block text-center text-sm font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 mt-2"
                  onClick={() => setCurrentTab('login')}
                >
                  Back to login
                </button>
              </form>
            )}
          </div>
        </main>
      )}
    </div>
  );
};
