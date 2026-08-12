import React, { useState } from 'react';
import { Search, GraduationCap, Mail, BookOpen, Award, CheckCircle2, User } from 'lucide-react';

export const StudentListTab = ({ students, onSelectStudent, onOpenAddModal }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMajor, setSelectedMajor] = useState('All');

  const majors = ['All', ...new Set(students.map((s) => s.major))];

  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.major.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMajor = selectedMajor === 'All' || s.major === selectedMajor;
    return matchesSearch && matchesMajor;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <GraduationCap className="w-5 h-5 text-emerald-600" />
            <h2 className="text-base font-bold text-slate-900">Complete Student Directory ({students.length} Total)</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            All registered student profiles, academic standing, GPA, and scholarship statuses.
          </p>
        </div>

        <button
          onClick={onOpenAddModal}
          className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 shadow-xs transition-colors shrink-0 cursor-pointer"
        >
          + Add New Student
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, email, or major..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-emerald-600"
          />
        </div>

        {/* Major Filter */}
        <div className="flex items-center space-x-2 w-full md:w-auto overflow-x-auto">
          <span className="text-xs text-slate-500 font-medium shrink-0">Filter Major:</span>
          {majors.map((major) => (
            <button
              key={major}
              onClick={() => setSelectedMajor(major)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedMajor === major
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {major}
            </button>
          ))}
        </div>
      </div>

      {/* Roster Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStudents.map((s) => {
          const scholarshipVal = s.scholarshipScore || Math.round(s.gpa * 22);
          const isLowRisk = !s.riskLevel || s.riskLevel === 'Low Risk / On Track';

          return (
            <div
              key={s.id}
              onClick={() => onSelectStudent(s.id)}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-sm">
                    {s.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{s.name}</h3>
                    <p className="text-xs text-slate-500 flex items-center mt-0.5">
                      <Mail className="w-3 h-3 mr-1" /> {s.email}
                    </p>
                  </div>
                </div>

                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                    isLowRisk ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                  }`}
                >
                  {s.riskLevel || 'Low Risk'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-lg border border-slate-100 text-center text-xs">
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Major</p>
                  <p className="font-semibold text-slate-800 truncate">{s.major}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">GPA</p>
                  <p className="font-bold text-slate-900">{s.gpa.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Study Hrs</p>
                  <p className="font-semibold text-slate-800">{s.weeklyStudyHours}h/wk</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                <span className="text-slate-500 flex items-center">
                  <Award className="w-3.5 h-3.5 mr-1 text-amber-500" />
                  Score: <strong className="ml-1 text-slate-800">{scholarshipVal}/100</strong>
                </span>

                <span className="text-emerald-600 font-semibold hover:underline flex items-center">
                  View Profile →
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
