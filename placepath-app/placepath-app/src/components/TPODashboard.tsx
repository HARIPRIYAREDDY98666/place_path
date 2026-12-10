import React, { useState } from 'react';
import { Users, Briefcase, Bell, Search, Plus, Send, TrendingUp } from 'lucide-react';

export const TPODashboard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [yearFilter, setYearFilter] = useState('All');
  const [minCgpa, setMinCgpa] = useState('7.0');

  const [announcementText, setAnnouncementText] = useState('');
  const [announcements, setAnnouncements] = useState([
    { id: 'ann_1', title: 'Infosys SP/DSE Registration Deadline Extended to 20th Aug', date: '18 Aug 2026' },
    { id: 'ann_2', title: 'Mock Technical Interview slots open for 3rd Year CSE students', date: '15 Aug 2026' }
  ]);

  const studentsList = [
    { id: 'st_1', name: 'Bhagya', email: 'bhagya@gmail.com', branch: 'CSE', year: '3rd Year', cgpa: 8.65, readiness: 78, status: 'Eligible', target: 'Product' },
    { id: 'st_2', name: 'Rahul Sharma', email: 'rahul@college.edu', branch: 'CSE', year: '3rd Year', cgpa: 8.2, readiness: 72, status: 'Eligible', target: 'Product' },
    { id: 'st_3', name: 'Priya Verma', email: 'priya@college.edu', branch: 'ECE', year: '4th Year', cgpa: 7.8, readiness: 85, status: 'Placed (Infosys)', target: 'Service' },
    { id: 'st_4', name: 'Amit Patel', email: 'amit@college.edu', branch: 'IT', year: '4th Year', cgpa: 6.9, readiness: 64, status: 'Needs Improvement', target: 'Service' },
    { id: 'st_5', name: 'Sneha Reddy', email: 'sneha@college.edu', branch: 'CSE', year: '2nd Year', cgpa: 9.1, readiness: 68, status: 'Eligible', target: 'Product' }
  ];

  const filteredStudents = studentsList.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesYear = yearFilter === 'All' || s.year === yearFilter;
    const matchesCgpa = s.cgpa >= parseFloat(minCgpa);
    return matchesSearch && matchesYear && matchesCgpa;
  });

  const handleSendAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcementText) return;
    setAnnouncements([{ id: `ann_${Date.now()}`, title: announcementText, date: 'Today' }, ...announcements]);
    setAnnouncementText('');
    alert('Announcement posted to all student dashboards!');
  };

  return (
    <div className="space-y-8 pb-12">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-3xl font-black text-slate-900 dark:text-slate-100">TPO Console</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-pink-100 dark:bg-pink-950 text-[#FF4F87]">
              Training & Placement Office
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Monitor student placement readiness, broadcast announcements, and track drive eligibility.
          </p>
        </div>

        <button
          onClick={() => alert('Post Drive Modal')}
          className="px-5 py-3 rounded-2xl bg-placepath-gradient text-white text-xs font-black shadow-md shadow-pink-500/20 flex items-center space-x-1"
        >
          <Plus className="w-4 h-4" />
          <span>Post Campus Drive</span>
        </button>
      </div>

      {/* TPO METRICS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-pink-100 dark:border-slate-800 text-center space-y-1">
          <Users className="w-5 h-5 text-[#FF4F87] mx-auto" />
          <div className="text-2xl font-black text-slate-900 dark:text-slate-100">1,250</div>
          <span className="text-[10px] font-bold text-slate-400 uppercase">Registered Students</span>
        </div>
        <div className="glass-card p-5 rounded-2xl border border-pink-100 dark:border-slate-800 text-center space-y-1">
          <Briefcase className="w-5 h-5 text-emerald-600 mx-auto" />
          <div className="text-2xl font-black text-emerald-600">420 Offers</div>
          <span className="text-[10px] font-bold text-slate-400 uppercase">Total Placements</span>
        </div>
        <div className="glass-card p-5 rounded-2xl border border-pink-100 dark:border-slate-800 text-center space-y-1">
          <TrendingUp className="w-5 h-5 text-[#FF4F87] mx-auto" />
          <div className="text-2xl font-black text-slate-900 dark:text-slate-100">76.4%</div>
          <span className="text-[10px] font-bold text-slate-400 uppercase">Avg Campus Readiness</span>
        </div>
        <div className="glass-card p-5 rounded-2xl border border-pink-100 dark:border-slate-800 text-center space-y-1">
          <Bell className="w-5 h-5 text-amber-500 mx-auto" />
          <div className="text-2xl font-black text-slate-900 dark:text-slate-100">18 Drives</div>
          <span className="text-[10px] font-bold text-slate-400 uppercase">Active Campus Hiring</span>
        </div>
      </div>

      {/* ANNOUNCEMENT PUBLISHER */}
      <div className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-4 text-xs">
        <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base flex items-center space-x-2">
          <Bell className="w-4 h-4 text-[#FF4F87]" />
          <span>Post Placement Announcement</span>
        </h3>
        <form onSubmit={handleSendAnnouncement} className="flex gap-3">
          <input
            type="text"
            required
            placeholder="Broadcast announcement to all batch students (e.g. TCS NQT Hall Ticket release)..."
            value={announcementText}
            onChange={(e) => setAnnouncementText(e.target.value)}
            className="flex-grow p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-[#FF4F87] focus:outline-none"
          />
          <button type="submit" className="px-6 py-3 rounded-xl bg-placepath-gradient text-white font-bold flex items-center space-x-1 shrink-0">
            <Send className="w-4 h-4" />
            <span>Broadcast</span>
          </button>
        </form>

        <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          {announcements.map(a => (
            <div key={a.id} className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex justify-between items-center">
              <span className="font-semibold text-slate-800 dark:text-slate-200">{a.title}</span>
              <span className="text-[10px] text-slate-400">{a.date}</span>
            </div>
          ))}
        </div>
      </div>

      {/* STUDENT ELIGIBILITY FILTER & MONITORING TABLE */}
      <div className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-6 text-xs">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">Student Preparation & Drive Eligibility Monitor</h3>
            <p className="text-slate-500">Filter students by minimum CGPA and academic year for upcoming placement drives.</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search student..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100"
              />
            </div>

            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="p-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-bold"
            >
              <option value="All">All Years</option>
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="4th Year">4th Year</option>
            </select>

            <select
              value={minCgpa}
              onChange={(e) => setMinCgpa(e.target.value)}
              className="p-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-bold"
            >
              <option value="6.0">Min CGPA 6.0</option>
              <option value="7.0">Min CGPA 7.0</option>
              <option value="8.0">Min CGPA 8.0</option>
            </select>
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase text-[10px]">
                <th className="pb-3">Student Name</th>
                <th className="pb-3">Branch & Year</th>
                <th className="pb-3">CGPA</th>
                <th className="pb-3">Readiness Score</th>
                <th className="pb-3">Drive Status</th>
                <th className="pb-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredStudents.map(st => (
                <tr key={st.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-3">
                    <strong className="text-slate-900 dark:text-slate-100 block">{st.name}</strong>
                    <span className="text-[10px] text-slate-400">{st.email}</span>
                  </td>
                  <td className="py-3 text-slate-700 dark:text-slate-300 font-semibold">{st.branch} • {st.year}</td>
                  <td className="py-3 font-bold text-slate-900 dark:text-slate-100">{st.cgpa} / 10</td>
                  <td className="py-3">
                    <span className="font-extrabold text-[#FF4F87]">{st.readiness}%</span>
                  </td>
                  <td className="py-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      st.status.includes('Placed') ? 'bg-emerald-100 text-emerald-700' : 'bg-pink-100 text-[#FF4F87]'
                    }`}>
                      {st.status}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button onClick={() => alert(`Viewing preparation analytics for ${st.name}`)} className="text-[#FF4F87] font-bold text-[11px] hover:underline">
                      View Progress →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
