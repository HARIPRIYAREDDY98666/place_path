import React, { useState } from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import { Calendar as CalendarIcon, Clock, Plus, Moon, Sun, Bell } from 'lucide-react';

interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  tag: 'Deadline' | 'Drive' | 'Exam' | 'Interview' | 'Talk';
  company?: string;
  time?: string;
}

export const CalendarPage: React.FC = () => {
  const { darkMode, toggleDarkMode } = usePlacePath();
  const [selectedTag, setSelectedTag] = useState<string>('All');
  
  const [events, setEvents] = useState<CalendarEvent[]>([
    { id: 'ev_1', title: 'TCS NQT registration closes', date: '12 Aug 2026', tag: 'Deadline', company: 'TCS', time: '11:59 PM' },
    { id: 'ev_2', title: 'Infosys campus drive — Round 1', date: '18 Aug 2026', tag: 'Drive', company: 'Infosys', time: '10:00 AM' },
    { id: 'ev_3', title: 'Amazon SDE intern OA', date: '22 Aug 2026', tag: 'Exam', company: 'Amazon', time: '02:00 PM' },
    { id: 'ev_4', title: 'Mock HR interview slot', date: '28 Aug 2026', tag: 'Interview', time: '04:00 PM' },
    { id: 'ev_5', title: 'Smart India Hackathon submission', date: '05 Sep 2026', tag: 'Deadline', time: '06:00 PM' },
    { id: 'ev_6', title: 'Deloitte pre-placement talk', date: '10 Sep 2026', tag: 'Talk', company: 'Deloitte', time: '11:00 AM' }
  ]);

  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventDate, setNewEventDate] = useState('');
  const [newEventTag, setNewEventTag] = useState<CalendarEvent['tag']>('Drive');
  const [showAddForm, setShowAddForm] = useState(false);

  const tags: (CalendarEvent['tag'] | 'All')[] = ['All', 'Drive', 'Exam', 'Interview', 'Deadline', 'Talk'];

  const filteredEvents = events.filter(e => selectedTag === 'All' || e.tag === selectedTag);

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle || !newEventDate) return;
    const newEv: CalendarEvent = {
      id: `ev_${Date.now()}`,
      title: newEventTitle,
      date: newEventDate,
      tag: newEventTag
    };
    setEvents([newEv, ...events]);
    setNewEventTitle('');
    setNewEventDate('');
    setShowAddForm(false);
  };

  const getTagBadgeStyle = (tag: CalendarEvent['tag']) => {
    switch (tag) {
      case 'Deadline':
        return 'bg-rose-100 dark:bg-rose-950/80 text-rose-600 border-rose-200';
      case 'Drive':
        return 'bg-pink-100 dark:bg-pink-950/80 text-[#FF4F87] border-pink-200';
      case 'Exam':
        return 'bg-amber-100 dark:bg-amber-950/80 text-amber-600 border-amber-200';
      case 'Interview':
        return 'bg-purple-100 dark:bg-purple-950/80 text-purple-600 border-purple-200';
      case 'Talk':
        return 'bg-blue-100 dark:bg-blue-950/80 text-blue-600 border-blue-200';
      default:
        return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* HEADER SECTION MATCHING EXACT SPECIFICATIONS */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-3xl font-black text-slate-900 dark:text-slate-100">Calendar</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-pink-100 dark:bg-pink-950 text-[#FF4F87]">
              Placement Drives
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">Drives, exams, interviews and deadlines</p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={toggleDarkMode}
            className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 shadow-sm hover:border-[#FF4F87]"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          <div className="relative p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 shadow-sm">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FF4F87] rounded-full animate-ping" />
          </div>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-4 py-2.5 rounded-xl bg-placepath-gradient text-white font-bold text-xs shadow-md shadow-pink-500/20 flex items-center space-x-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Event</span>
          </button>
        </div>
      </div>

      {showAddForm && (
        <form onSubmit={handleAddEvent} className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-4 text-xs animate-in fade-in duration-200">
          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">Add New Calendar Event</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Event Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Wipro NQT Round 1"
                value={newEventTitle}
                onChange={(e) => setNewEventTitle(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Date</label>
              <input
                type="text"
                required
                placeholder="e.g. 15 Sep 2026"
                value={newEventDate}
                onChange={(e) => setNewEventDate(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Category Tag</label>
              <select
                value={newEventTag}
                onChange={(e) => setNewEventTag(e.target.value as CalendarEvent['tag'])}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              >
                <option value="Drive">Drive</option>
                <option value="Exam">Exam</option>
                <option value="Interview">Interview</option>
                <option value="Deadline">Deadline</option>
                <option value="Talk">Talk</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end space-x-2 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-placepath-gradient text-white font-bold shadow-sm"
            >
              Save Event
            </button>
          </div>
        </form>
      )}

      {/* FILTER TAG PILLS */}
      <div className="flex space-x-2 overflow-x-auto pb-1">
        {tags.map(t => (
          <button
            key={t}
            onClick={() => setSelectedTag(t)}
            className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 transition-all ${
              selectedTag === t
                ? 'bg-placepath-gradient text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-pink-300'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* EVENT LIST DISPLAY MATCHING EXACT SPECIFICATIONS */}
      <div className="space-y-3">
        {filteredEvents.map((event) => (
          <div
            key={event.id}
            className="glass-card p-4 sm:p-5 rounded-2xl border border-pink-100 dark:border-slate-800 hover:border-[#FF4F87] transition-all flex items-center justify-between gap-4 group"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-pink-50 dark:bg-pink-950/60 border border-pink-100 text-[#FF4F87] flex items-center justify-center font-bold shrink-0 group-hover:scale-105 transition-transform">
                <CalendarIcon className="w-6 h-6" />
              </div>

              <div>
                <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm sm:text-base group-hover:text-[#FF4F87] transition-colors">
                  {event.title}
                </h3>
                <div className="flex items-center space-x-2 text-xs text-slate-400 mt-0.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{event.date}</span>
                  {event.time && <span>• {event.time}</span>}
                </div>
              </div>
            </div>

            <span className={`px-3 py-1 rounded-full text-xs font-black border uppercase tracking-wider shrink-0 ${getTagBadgeStyle(event.tag)}`}>
              Tag: {event.tag}
            </span>
          </div>
        ))}

        {filteredEvents.length === 0 && (
          <div className="text-center py-12 glass-card rounded-3xl border border-dashed border-slate-200 dark:border-slate-800">
            <p className="text-xs text-slate-400">No events found matching "{selectedTag}".</p>
          </div>
        )}
      </div>
    </div>
  );
};
