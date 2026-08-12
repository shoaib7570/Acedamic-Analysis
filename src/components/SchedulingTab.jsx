import React, { useState } from 'react';
import {
  CalendarDays,
  Clock,
  Plus,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';

export const SchedulingTab = ({ student, onUpdateStudent }) => {
  const [filterPriority, setFilterPriority] = useState('All');
  const [showAddAssignment, setShowAddAssignment] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDueDate, setNewDueDate] = useState('2026-08-25');
  const [newPriority, setNewPriority] = useState('High');

  if (!student) return null;

  // Filter assignments
  const filteredAssignments = (student.assignments || []).filter((a) => {
    if (filterPriority === 'All') return true;
    return a.priority === filterPriority;
  });

  // Toggle assignment status
  const toggleAssignmentStatus = (id) => {
    const updated = (student.assignments || []).map((a) => {
      if (a.id === id) {
        const isDone = a.status === 'Completed';
        return {
          ...a,
          status: isDone ? 'Pending' : 'Completed',
        };
      }
      return a;
    });
    onUpdateStudent({ ...student, assignments: updated });
  };

  const handleAddAssignment = (e) => {
    e.preventDefault();
    if (!newTitle) return;

    const newAssign = {
      id: `a-${Date.now()}`,
      courseCode: student.courses?.[0]?.code || 'CS 301',
      title: newTitle,
      dueDate: newDueDate,
      priority: newPriority,
      status: 'Pending',
      weightPct: 10,
    };

    onUpdateStudent({
      ...student,
      assignments: [...(student.assignments || []), newAssign],
    });

    setNewTitle('');
    setShowAddAssignment(false);
  };

  const updateExamPrepProgress = (examId, delta) => {
    const updatedExams = (student.exams || []).map((e) => {
      if (e.id === examId) {
        const nextVal = Math.min(100, Math.max(0, e.prepProgressPct + delta));
        return { ...e, prepProgressPct: nextVal };
      }
      return e;
    });

    onUpdateStudent({ ...student, exams: updatedExams });
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-2">
            <CalendarDays className="w-5 h-5 text-emerald-600" />
            <h2 className="text-base font-bold text-slate-900">Academic Deadline Tracker & Exam Prep Scheduler</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-xl">
            Integrated study scheduler and deadline calendar for {student.name}.
          </p>
        </div>
      </div>

      {/* Main Grid: Assignments vs Exam Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Course Assignments List */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-900">Assignments & Homework Log</h3>
            </div>
            <button
              onClick={() => setShowAddAssignment(!showAddAssignment)}
              className="px-2.5 py-1 rounded-md bg-emerald-600 text-white text-xs font-medium hover:bg-emerald-700 transition-colors flex items-center cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 mr-1" /> Add Assignment
            </button>
          </div>

          {showAddAssignment && (
            <form onSubmit={handleAddAssignment} className="p-4 bg-emerald-50/50 border-b border-emerald-100 space-y-3">
              <p className="text-xs font-semibold text-emerald-900">Add Assignment Deadline</p>
              <div className="space-y-2 text-xs">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-600 mb-1">Assignment Title</label>
                  <input
                    type="text"
                    placeholder="e.g. JavaScript ML Algorithm Submission"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-600 mb-1">Due Date</label>
                    <input
                      type="date"
                      value={newDueDate}
                      onChange={(e) => setNewDueDate(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-600 mb-1">Priority</label>
                    <select
                      value={newPriority}
                      onChange={(e) => setNewPriority(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white"
                    >
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="flex justify-end space-x-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowAddAssignment(false)}
                  className="px-3 py-1 rounded-md text-xs text-slate-600 hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3 py-1 rounded-md bg-emerald-600 text-white text-xs font-medium hover:bg-emerald-700"
                >
                  Save Deadline
                </button>
              </div>
            </form>
          )}

          {/* Filter Bar */}
          <div className="px-4 py-2 bg-slate-50/50 border-b border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">Filter Priority:</span>
            <div className="flex space-x-1">
              {['All', 'High', 'Medium', 'Low'].map((p) => (
                <button
                  key={p}
                  onClick={() => setFilterPriority(p)}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-semibold transition-colors cursor-pointer ${
                    filterPriority === p ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {filteredAssignments.map((a) => {
              const isDone = a.status === 'Completed';

              return (
                <div key={a.id} className="p-3.5 hover:bg-slate-50 transition-colors flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-xs font-bold px-1.5 py-0.5 rounded-xs bg-slate-100 text-slate-700">
                        {a.courseCode}
                      </span>
                      <span className={`text-xs font-bold ${isDone ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                        {a.title}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">
                      Due: <span className="font-semibold text-slate-800">{a.dueDate}</span> • Weight: {a.weightPct}%
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                        a.priority === 'High' ? 'bg-rose-100 text-rose-800' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {a.priority}
                    </span>
                    <button
                      onClick={() => toggleAssignmentStatus(a.id)}
                      className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                        isDone ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-400 hover:text-slate-700'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Exam Schedule & Prep Tracker */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-900">Upcoming Exams & Readiness Prep</h3>
            </div>
          </div>

          <div className="p-4 space-y-4">
            {(student.exams || []).map((exam) => (
              <div key={exam.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-sm bg-indigo-100 text-indigo-800">
                      {exam.courseCode}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 mt-1">{exam.title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Date: <span className="font-semibold">{exam.date}</span> at {exam.time} ({exam.location})
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold uppercase text-slate-400">Target Score</p>
                    <p className="text-sm font-extrabold text-emerald-600">{exam.targetScore}%</p>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-600 mb-1">
                    <span>Study Preparation Readiness</span>
                    <span className="font-bold text-slate-900">{exam.prepProgressPct}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-emerald-600 h-2 rounded-full transition-all"
                      style={{ width: `${exam.prepProgressPct}%` }}
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-2 pt-1">
                  <button
                    onClick={() => updateExamPrepProgress(exam.id, -10)}
                    className="px-2 py-1 rounded-md bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    -10% Prep
                  </button>
                  <button
                    onClick={() => updateExamPrepProgress(exam.id, 10)}
                    className="px-2 py-1 rounded-md bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 cursor-pointer"
                  >
                    +10% Prep Completed
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
