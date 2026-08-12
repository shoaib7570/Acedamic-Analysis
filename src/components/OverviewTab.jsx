import React from 'react';
import {
  GraduationCap,
  Clock,
  AlertTriangle,
  Award,
  TrendingUp,
  ArrowUpRight,
  BookOpen,
  Calendar,
} from 'lucide-react';
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
  PieChart,
  Pie,
} from 'recharts';

export const OverviewTab = ({
  students,
  analyticsResult,
  selectedStudent,
  onSelectStudent,
  onNavigateTab,
}) => {
  // Aggregate KPIs
  const totalStudents = students.length;
  const avgGpa = (students.reduce((acc, s) => acc + s.gpa, 0) / totalStudents).toFixed(2);
  const avgStudy = (students.reduce((acc, s) => acc + s.weeklyStudyHours, 0) / totalStudents).toFixed(1);

  const atRiskStudents = analyticsResult?.students.filter((s) => s.riskLevel !== 'Low Risk / On Track') || [];
  const scholarshipHolders = analyticsResult?.students.filter((s) => s.fundingPercentage && s.fundingPercentage > 0) || [];

  // Chart data for Grade vs Study Hours
  const chartData = students.map((s) => ({
    name: s.name.split(' ')[0],
    GPA: s.gpa,
    StudyHours: s.weeklyStudyHours,
    Attendance: s.attendancePct,
    ScholarshipScore: s.scholarshipScore || (s.gpa * 20),
  }));

  // Pie data for Risk Distribution
  const lowRiskCount = students.length - atRiskStudents.length;
  const modRiskCount = atRiskStudents.filter((s) => s.riskLevel === 'Moderate Risk').length;
  const highRiskCount = atRiskStudents.filter((s) => s.riskLevel === 'High Risk').length;

  const pieData = [
    { name: 'Low Risk / On Track', value: lowRiskCount || 1, color: '#10b981' },
    { name: 'Moderate Risk', value: modRiskCount, color: '#f59e0b' },
    { name: 'High Risk', value: highRiskCount, color: '#ef4444' },
  ].filter((d) => d.value > 0);

  // All upcoming exams across students
  const allExams = selectedStudent?.exams || [];
  const allAssignments = (selectedStudent?.assignments || []).filter((a) => a.status !== 'Completed');

  return (
    <div className="space-y-6">
      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Average Class GPA</p>
            <div className="flex items-baseline mt-1">
              <span className="text-2xl font-bold text-slate-900">{avgGpa}</span>
              <span className="ml-2 text-xs font-semibold text-emerald-600 flex items-center">
                <TrendingUp className="w-3 h-3 mr-0.5" /> +0.12 vs Target
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">4.0 Scale Standard</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <GraduationCap className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Weekly Study Hours</p>
            <div className="flex items-baseline mt-1">
              <span className="text-2xl font-bold text-slate-900">{avgStudy} hrs</span>
              <span className="ml-2 text-xs font-medium text-slate-500">avg / student</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">JavaScript Analytics Benchmark</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Scholarship Qualified</p>
            <div className="flex items-baseline mt-1">
              <span className="text-2xl font-bold text-slate-900">{scholarshipHolders.length}</span>
              <span className="ml-1 text-xs font-medium text-slate-500">/ {totalStudents} Students</span>
            </div>
            <p className="text-xs text-amber-600 font-medium mt-1">Weighted Eligibility Matrix</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Academic Risk Status</p>
            <div className="flex items-baseline mt-1">
              <span className="text-2xl font-bold text-slate-900">{atRiskStudents.length}</span>
              <span className="ml-2 text-xs font-medium text-rose-600">Action Needed</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">Attendance & Study Threshold</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Visualizations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Composed Chart: GPA vs Study Hours */}
        <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Academic Performance vs Study Commitment</h3>
              <p className="text-xs text-slate-500">Student GPA (Bar) compared to Weekly Study Hours (Line)</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis yAxisId="left" domain={[0, 4.0]} tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis yAxisId="right" orientation="right" domain={[0, 30]} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', borderColor: '#e2e8f0', fontSize: '12px' }}
                />
                <Bar yAxisId="left" dataKey="GPA" fill="#10b981" radius={[4, 4, 0, 0]} name="GPA (4.0 Scale)" />
                <Line yAxisId="right" type="monotone" dataKey="StudyHours" stroke="#6366f1" strokeWidth={2.5} dot={{ r: 4 }} name="Weekly Study Hours" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Breakdown Pie */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Student Risk Classification</h3>
            <p className="text-xs text-slate-500 mb-2">Automated risk categorization by algorithm</p>
            <div className="h-48 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ fontSize: '12px', borderRadius: '8px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-600 font-medium">{item.name}</span>
                </div>
                <span className="font-bold text-slate-900">{item.value} Students</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Roster & Quick Scheduling Preview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Student Roster Quick Table */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 bg-slate-50/80 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Student Academic Profiles</h3>
              <p className="text-xs text-slate-500">Data collection records & scholarship composite scores</p>
            </div>
            <button
              onClick={() => onNavigateTab('academics')}
              className="text-xs text-emerald-600 font-semibold hover:text-emerald-700 cursor-pointer"
            >
              View Full Records →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-slate-500 font-semibold uppercase tracking-wider text-[10px] border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">Student Name</th>
                  <th className="px-4 py-3">Major & Year</th>
                  <th className="px-4 py-3">GPA</th>
                  <th className="px-4 py-3">Study Hours</th>
                  <th className="px-4 py-3">Scholarship Score</th>
                  <th className="px-4 py-3">Risk Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.map((student) => {
                  const isSelected = student.id === selectedStudent?.id;
                  const scholarshipVal = student.scholarshipScore || 80;
                  const isLowRisk = !student.riskLevel || student.riskLevel === 'Low Risk / On Track';

                  return (
                    <tr
                      key={student.id}
                      onClick={() => onSelectStudent(student.id)}
                      className={`hover:bg-slate-50 cursor-pointer transition-colors ${
                        isSelected ? 'bg-emerald-50/60 font-medium' : ''
                      }`}
                    >
                      <td className="px-4 py-3 font-semibold text-slate-900 flex items-center space-x-2">
                        <span className="w-7 h-7 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs">
                          {student.name.charAt(0)}
                        </span>
                        <span>{student.name}</span>
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {student.major} ({student.year})
                      </td>
                      <td className="px-4 py-3 font-bold text-slate-900">{student.gpa.toFixed(2)}</td>
                      <td className="px-4 py-3 text-slate-700">{student.weeklyStudyHours} hrs/wk</td>
                      <td className="px-4 py-3">
                        <span className="font-semibold text-slate-900">{scholarshipVal}</span>
                        <span className="text-slate-400 text-[10px]"> /100</span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            isLowRisk
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {student.riskLevel || 'Low Risk'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Student Active Schedule & Deadlines Widget */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Active Deadlines & Exams</h3>
              <p className="text-xs text-slate-500">For {selectedStudent?.name || 'Student'}</p>
            </div>
            <button
              onClick={() => onNavigateTab('scheduling')}
              className="text-xs text-emerald-600 font-semibold hover:text-emerald-700 cursor-pointer"
            >
              Calendar →
            </button>
          </div>

          {/* Next Exam */}
          <div>
            <p className="text-[11px] font-semibold uppercase text-slate-400 tracking-wider mb-2 flex items-center">
              <Calendar className="w-3.5 h-3.5 mr-1 text-slate-500" /> Upcoming Exam
            </p>
            {allExams.length > 0 ? (
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">{allExams[0].title}</span>
                  <span className="text-[10px] font-semibold bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded-sm">
                    {allExams[0].date}
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  Course: {allExams[0].courseCode} • Target: {allExams[0].targetScore}%
                </p>
                <div className="w-full bg-amber-100 rounded-full h-1.5 mt-1">
                  <div
                    className="bg-amber-600 h-1.5 rounded-full"
                    style={{ width: `${allExams[0].prepProgressPct}%` }}
                  />
                </div>
                <p className="text-[10px] text-amber-800 text-right font-medium">
                  {allExams[0].prepProgressPct}% Exam Prep Completed
                </p>
              </div>
            ) : (
              <p className="text-xs text-slate-500 italic">No exams scheduled.</p>
            )}
          </div>

          {/* Pending Assignments */}
          <div>
            <p className="text-[11px] font-semibold uppercase text-slate-400 tracking-wider mb-2 flex items-center">
              <BookOpen className="w-3.5 h-3.5 mr-1 text-slate-500" /> Pending Assignments
            </p>
            <div className="space-y-2">
              {allAssignments.length > 0 ? (
                allAssignments.slice(0, 3).map((a) => (
                  <div key={a.id} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-slate-900">{a.title}</p>
                      <p className="text-[10px] text-slate-500">{a.courseCode} • Due {a.dueDate}</p>
                    </div>
                    <span
                      className={`px-1.5 py-0.5 rounded-xs text-[10px] font-semibold ${
                        a.priority === 'High'
                          ? 'bg-rose-100 text-rose-700'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {a.priority}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-500 italic">All assignments completed!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
