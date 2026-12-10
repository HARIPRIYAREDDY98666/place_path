import React, { useState } from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import { ShieldCheck, Building2, CheckCircle2, BarChart3 } from 'lucide-react';

export const RoleDashboards: React.FC<{ mode: 'tpo' | 'recruiter' | 'admin' }> = ({ mode }) => {
  const { jobs } = usePlacePath();

  const [driveCompany, setDriveCompany] = useState('');
  const [driveRole, setDriveRole] = useState('');
  const [driveSalary, setDriveSalary] = useState('');
  const [driveSuccess, setDriveSuccess] = useState(false);

  const handleCreateDrive = (e: React.FormEvent) => {
    e.preventDefault();
    setDriveSuccess(true);
    setTimeout(() => setDriveSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 pb-12">
      {mode === 'tpo' && (
        <div className="space-y-8">
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-pink-100 dark:border-slate-800 bg-placepath-soft-gradient space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Training & Placement Officer (TPO) Portal</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-slate-100">
              Campus Placement Management Console
            </h2>
            <p className="text-xs text-slate-500">Monitor student readiness, organize campus drives, and manage recruiter relations.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div className="glass-card p-4 rounded-2xl border border-pink-100 text-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Registered Students</span>
              <div className="text-2xl font-black text-slate-900 dark:text-slate-100 mt-1">1,240</div>
            </div>
            <div className="glass-card p-4 rounded-2xl border border-pink-100 text-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Avg Readiness Score</span>
              <div className="text-2xl font-black text-[#FF4F87] mt-1">76%</div>
            </div>
            <div className="glass-card p-4 rounded-2xl border border-pink-100 text-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Active Campus Drives</span>
              <div className="text-2xl font-black text-emerald-600 mt-1">12</div>
            </div>
            <div className="glass-card p-4 rounded-2xl border border-pink-100 text-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Offers Generated</span>
              <div className="text-2xl font-black text-amber-500 mt-1">340</div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-pink-100 space-y-4">
            <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">Announce New Campus Drive</h3>
            
            {driveSuccess && (
              <div className="p-3 bg-emerald-50 text-emerald-700 rounded-xl text-xs font-bold flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Campus drive announcement posted successfully!</span>
              </div>
            )}

            <form onSubmit={handleCreateDrive} className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <input
                type="text"
                required
                placeholder="Company Name (e.g. Infosys)"
                value={driveCompany}
                onChange={(e) => setDriveCompany(e.target.value)}
                className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100"
              />
              <input
                type="text"
                required
                placeholder="Job Role (e.g. Specialist Programmer)"
                value={driveRole}
                onChange={(e) => setDriveRole(e.target.value)}
                className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100"
              />
              <input
                type="text"
                required
                placeholder="CTC / Package (e.g. ₹9.5 LPA)"
                value={driveSalary}
                onChange={(e) => setDriveSalary(e.target.value)}
                className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100"
              />
              <button
                type="submit"
                className="sm:col-span-3 py-2.5 bg-placepath-gradient text-white font-bold rounded-xl shadow-md"
              >
                Post Campus Drive Alert
              </button>
            </form>
          </div>
        </div>
      )}

      {mode === 'recruiter' && (
        <div className="space-y-8">
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-pink-100 dark:border-slate-800 bg-placepath-soft-gradient space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] text-xs font-bold">
              <Building2 className="w-3.5 h-3.5" />
              <span>Company Recruiter Portal</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-slate-100">
              Corporate Talent Acquisition Dashboard
            </h2>
            <p className="text-xs text-slate-500">Post off-campus job openings, review student ATS profiles, and schedule interviews.</p>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-pink-100 space-y-4">
            <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm">Active Job Postings & Applicants</h3>
            <div className="space-y-2 text-xs">
              {jobs.map(j => (
                <div key={j.id} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl flex justify-between items-center">
                  <div>
                    <strong className="text-slate-900 dark:text-slate-100 block">{j.role}</strong>
                    <span className="text-slate-500">{j.company} • {j.salary}</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-pink-100 text-[#FF4F87] font-bold">14 Applicants</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {mode === 'admin' && (
        <div className="space-y-8">
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-pink-100 dark:border-slate-800 bg-placepath-soft-gradient space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] text-xs font-bold">
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Platform Super Admin</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-slate-100">
              PlacePath System Administration
            </h2>
            <p className="text-xs text-slate-500">Manage user accounts, companies, adaptive question database, and system analytics.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="glass-card p-5 rounded-2xl text-center space-y-1">
              <span className="text-slate-400 font-bold uppercase">Total Users</span>
              <div className="text-3xl font-black text-[#FF4F87]">10,480</div>
            </div>
            <div className="glass-card p-5 rounded-2xl text-center space-y-1">
              <span className="text-slate-400 font-bold uppercase">Question Bank</span>
              <div className="text-3xl font-black text-emerald-600">1,250 Qs</div>
            </div>
            <div className="glass-card p-5 rounded-2xl text-center space-y-1">
              <span className="text-slate-400 font-bold uppercase">System Uptime</span>
              <div className="text-3xl font-black text-slate-800 dark:text-slate-100">99.98%</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
