import React, { useState } from 'react';
import { X, UserPlus } from 'lucide-react';

export const StudentFormModal = ({ isOpen, onClose, onAddStudent }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [major, setMajor] = useState('Computer Science');
  const [year, setYear] = useState('Junior');
  const [gpa, setGpa] = useState(3.6);
  const [weeklyStudyHours, setWeeklyStudyHours] = useState(18);
  const [attendancePct, setAttendancePct] = useState(90);
  const [extracurricularScore, setExtracurricularScore] = useState(80);
  const [researchScore, setResearchScore] = useState(75);
  const [communityHours, setCommunityHours] = useState(30);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) return;

    const newStudent = {
      id: `s-${Date.now()}`,
      name,
      email,
      major,
      year,
      gpa: Number(gpa),
      weeklyStudyHours: Number(weeklyStudyHours),
      attendancePct: Number(attendancePct),
      extracurricularScore: Number(extracurricularScore),
      researchScore: Number(researchScore),
      communityHours: Number(communityHours),
      courses: [
        { id: `c-1-${Date.now()}`, code: 'CS 301', name: 'Data Mining & Machine Learning', credits: 4, grade: 'A-', scorePct: 91, instructor: 'Dr. Alan Turing' },
        { id: `c-2-${Date.now()}`, code: 'STAT 350', name: 'Statistical Data Analysis (JavaScript)', credits: 3, grade: 'B+', scorePct: 88, instructor: 'Dr. Florence Nightingale' },
      ],
      assignments: [
        { id: `a-1-${Date.now()}`, courseCode: 'CS 301', title: 'JavaScript Machine Learning Project', dueDate: '2026-08-22', priority: 'High', status: 'Pending', weightPct: 15 },
      ],
      exams: [
        { id: `e-1-${Date.now()}`, courseCode: 'CS 301', title: 'Midterm Machine Learning Exam', date: '2026-08-28', time: '10:00 AM', location: 'Hall B2', prepProgressPct: 60, targetScore: 90 },
      ],
      projects: [
        { id: `p-1-${Date.now()}`, title: 'Predictive Data Intelligence Capstone', courseCode: 'CS 301', deadline: '2026-09-10', status: 'In Progress', leadStudent: name, progressPct: 40 },
      ],
    };

    onAddStudent(newStudent);
    onClose();

    // Reset form
    setName('');
    setEmail('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <UserPlus className="w-5 h-5 text-emerald-600" />
            <h3 className="text-sm font-bold text-slate-900">Add New Student Profile</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-semibold text-slate-600 mb-1">Full Name</label>
              <input
                type="text"
                placeholder="e.g. Maya Lin"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-slate-600 mb-1">University Email</label>
              <input
                type="email"
                placeholder="e.g. maya.lin@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-semibold text-slate-600 mb-1">Major Discipline</label>
              <input
                type="text"
                value={major}
                onChange={(e) => setMajor(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-slate-600 mb-1">Academic Year</label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white"
              >
                <option value="Freshman">Freshman</option>
                <option value="Sophomore">Sophomore</option>
                <option value="Junior">Junior</option>
                <option value="Senior">Senior</option>
                <option value="Graduate">Graduate</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[10px] font-semibold text-slate-600 mb-1">GPA (0-4.0)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="4.0"
                value={gpa}
                onChange={(e) => setGpa(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-slate-600 mb-1">Study Hrs/Wk</label>
              <input
                type="number"
                min="0"
                max="80"
                value={weeklyStudyHours}
                onChange={(e) => setWeeklyStudyHours(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-slate-600 mb-1">Attendance %</label>
              <input
                type="number"
                min="0"
                max="100"
                value={attendancePct}
                onChange={(e) => setAttendancePct(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[10px] font-semibold text-slate-600 mb-1">Extracurricular (0-100)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={extracurricularScore}
                onChange={(e) => setExtracurricularScore(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-slate-600 mb-1">Research (0-100)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={researchScore}
                onChange={(e) => setResearchScore(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-slate-600 mb-1">Community Hours</label>
              <input
                type="number"
                min="0"
                max="300"
                value={communityHours}
                onChange={(e) => setCommunityHours(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 flex justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-xs cursor-pointer"
            >
              Save Student Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
