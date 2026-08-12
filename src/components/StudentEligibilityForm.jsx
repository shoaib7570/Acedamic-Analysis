import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  Award,
  User,
  GraduationCap,
  DollarSign,
  ShieldCheck,
  BookOpen,
  Download,
  Save,
  RotateCcw,
  Sparkles,
  HelpCircle,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';
import { exportToCSV } from '../utils/exportUtils';

export const StudentEligibilityForm = ({
  students = [],
  selectedStudent,
  onSelectStudent,
  onUpdateStudent,
}) => {
  // Candidate form state
  const [studentId, setStudentId] = useState(selectedStudent?.id || students[0]?.id || 'custom');
  const [name, setName] = useState(selectedStudent?.name || '');
  const [email, setEmail] = useState(selectedStudent?.email || '');
  const [major, setMajor] = useState(selectedStudent?.major || 'Computer Science & AI');
  const [year, setYear] = useState(selectedStudent?.year || 'Junior');
  const [gpa, setGpa] = useState(selectedStudent?.gpa ?? 3.65);
  const [attendancePct, setAttendancePct] = useState(selectedStudent?.attendancePct ?? 92);
  const [weeklyStudyHours, setWeeklyStudyHours] = useState(selectedStudent?.weeklyStudyHours ?? 18);
  const [extracurricularScore, setExtracurricularScore] = useState(selectedStudent?.extracurricularScore ?? 80);
  const [researchScore, setResearchScore] = useState(selectedStudent?.researchScore ?? 75);
  const [communityHours, setCommunityHours] = useState(selectedStudent?.communityHours ?? 45);
  
  // Financial & Conduct Criteria
  const [familyIncome, setFamilyIncome] = useState(selectedStudent?.familyIncome ?? 55000);
  const [needBasedAid, setNeedBasedAid] = useState(selectedStudent?.needBasedAid ?? true);
  const [firstGen, setFirstGen] = useState(selectedStudent?.firstGen ?? false);
  const [cleanConduct, setCleanConduct] = useState(selectedStudent?.cleanConduct ?? true);
  const [activeBacklogs, setActiveBacklogs] = useState(selectedStudent?.activeBacklogs ?? 0);

  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');

  // Sync form when selectedStudent changes
  useEffect(() => {
    if (selectedStudent) {
      setStudentId(selectedStudent.id);
      setName(selectedStudent.name || '');
      setEmail(selectedStudent.email || '');
      setMajor(selectedStudent.major || 'Computer Science & AI');
      setYear(selectedStudent.year || 'Junior');
      setGpa(selectedStudent.gpa ?? 3.5);
      setAttendancePct(selectedStudent.attendancePct ?? 90);
      setWeeklyStudyHours(selectedStudent.weeklyStudyHours ?? 18);
      setExtracurricularScore(selectedStudent.extracurricularScore ?? 75);
      setResearchScore(selectedStudent.researchScore ?? 70);
      setCommunityHours(selectedStudent.communityHours ?? 30);
      setFamilyIncome(selectedStudent.familyIncome ?? 55000);
      setNeedBasedAid(selectedStudent.needBasedAid ?? true);
      setFirstGen(selectedStudent.firstGen ?? false);
      setCleanConduct(selectedStudent.cleanConduct ?? true);
      setActiveBacklogs(selectedStudent.activeBacklogs ?? 0);
    }
  }, [selectedStudent]);

  // Handle switching selected student from dropdown
  const handleStudentSwitch = (e) => {
    const val = e.target.value;
    setStudentId(val);
    if (val === 'custom') {
      // Reset to blank candidate form
      setName('New Applicant Candidate');
      setEmail('candidate@university.edu');
      setGpa(3.5);
      setAttendancePct(90);
      setExtracurricularScore(75);
      setResearchScore(70);
      setCommunityHours(30);
      setFamilyIncome(50000);
      setNeedBasedAid(true);
      setFirstGen(false);
      setCleanConduct(true);
      setActiveBacklogs(0);
    } else {
      const found = students.find((s) => s.id === val);
      if (found && onSelectStudent) {
        onSelectStudent(found.id);
      }
    }
  };

  // Eligibility Evaluation Logic
  const numGpa = Number(gpa) || 0;
  const numAtt = Number(attendancePct) || 0;
  const numExtra = Number(extracurricularScore) || 0;
  const numRes = Number(researchScore) || 0;
  const numComm = Number(communityHours) || 0;
  const numIncome = Number(familyIncome) || 0;
  const numBacklogs = Number(activeBacklogs) || 0;

  const isStemMajor = /computer|data|software|engineering|math|stat|science|tech/i.test(major);

  // Evaluate Tiers
  const programs = [
    {
      id: 'presidential-gold',
      title: 'Presidential Honor Gold Grant',
      fundingPct: 100,
      valueAmount: '$15,000 / yr',
      criteria: [
        { label: 'Cumulative GPA ≥ 3.75', met: numGpa >= 3.75, current: numGpa.toFixed(2), target: '3.75' },
        { label: 'Extracurricular Score ≥ 85', met: numExtra >= 85, current: `${numExtra}`, target: '85' },
        { label: 'Research / Capstone Score ≥ 80', met: numRes >= 80, current: `${numRes}`, target: '80' },
        { label: 'Clean Conduct Record', met: cleanConduct, current: cleanConduct ? 'Clean' : 'Violation', target: 'Clean' },
        { label: 'Zero Active Backlogs', met: numBacklogs === 0, current: `${numBacklogs}`, target: '0' },
      ],
    },
    {
      id: 'deans-merit',
      title: "Dean's Academic Excellence Award",
      fundingPct: 60,
      valueAmount: '$9,000 / yr',
      criteria: [
        { label: 'Cumulative GPA ≥ 3.40', met: numGpa >= 3.40, current: numGpa.toFixed(2), target: '3.40' },
        { label: 'Attendance Rate ≥ 88%', met: numAtt >= 88, current: `${numAtt}%`, target: '88%' },
        { label: 'Research Score ≥ 70', met: numRes >= 70, current: `${numRes}`, target: '70' },
        { label: 'Clean Conduct Record', met: cleanConduct, current: cleanConduct ? 'Clean' : 'Violation', target: 'Clean' },
      ],
    },
    {
      id: 'stem-fellowship',
      title: 'STEM & Technical Leadership Fellowship',
      fundingPct: 40,
      valueAmount: '$6,000 / yr',
      criteria: [
        { label: 'Cumulative GPA ≥ 3.20', met: numGpa >= 3.20, current: numGpa.toFixed(2), target: '3.20' },
        { label: 'Enrolled in STEM Discipline', met: isStemMajor, current: major, target: 'STEM Major' },
        { label: 'Research ≥ 75 OR Extracurricular ≥ 80', met: numRes >= 75 || numExtra >= 80, current: `R:${numRes} / E:${numExtra}`, target: 'R:75 or E:80' },
        { label: 'Zero Active Backlogs', met: numBacklogs === 0, current: `${numBacklogs}`, target: '0' },
      ],
    },
    {
      id: 'opportunity-grant',
      title: 'Equal Opportunity Need-Based Fellowship',
      fundingPct: 50,
      valueAmount: '$7,500 / yr',
      criteria: [
        { label: 'Cumulative GPA ≥ 2.80', met: numGpa >= 2.80, current: numGpa.toFixed(2), target: '2.80' },
        { label: 'Family Income < $65,000 OR Need Aid', met: numIncome < 65000 || needBasedAid || firstGen, current: `$${numIncome.toLocaleString()} / Aid:${needBasedAid ? 'Yes' : 'No'}`, target: '<$65k or Aid' },
        { label: 'Clean Conduct Record', met: cleanConduct, current: cleanConduct ? 'Clean' : 'Violation', target: 'Clean' },
      ],
    },
    {
      id: 'community-leadership',
      title: 'Community Leadership & Service Award',
      fundingPct: 25,
      valueAmount: '$3,750 / yr',
      criteria: [
        { label: 'Cumulative GPA ≥ 3.00', met: numGpa >= 3.00, current: numGpa.toFixed(2), target: '3.00' },
        { label: 'Community Service Hours ≥ 40 hrs', met: numComm >= 40, current: `${numComm} hrs`, target: '40 hrs' },
        { label: 'Extracurricular Score ≥ 70', met: numExtra >= 70, current: `${numExtra}`, target: '70' },
      ],
    },
  ];

  // Evaluate overall eligibility
  const evaluatedPrograms = programs.map((prog) => {
    const totalCrit = prog.criteria.length;
    const metCrit = prog.criteria.filter((c) => c.met).length;
    const isEligible = metCrit === totalCrit;
    return { ...prog, totalCrit, metCrit, isEligible };
  });

  const eligiblePrograms = evaluatedPrograms.filter((p) => p.isEligible);
  const highestAward = eligiblePrograms.length > 0 ? eligiblePrograms[0] : null;

  const isOverallEligible = eligiblePrograms.length > 0;

  // Save changes to student record
  const handleSaveStudent = (e) => {
    e.preventDefault();
    if (!onUpdateStudent) return;

    const updated = {
      ...(selectedStudent || {}),
      id: studentId === 'custom' ? `s-${Date.now()}` : studentId,
      name,
      email,
      major,
      year,
      gpa: numGpa,
      attendancePct: numAtt,
      weeklyStudyHours,
      extracurricularScore: numExtra,
      researchScore: numRes,
      communityHours: numComm,
      familyIncome: numIncome,
      needBasedAid,
      firstGen,
      cleanConduct,
      activeBacklogs: numBacklogs,
      scholarshipAward: highestAward ? highestAward.title : 'Not Qualified',
      fundingPercentage: highestAward ? highestAward.fundingPct : 0,
      eligibilityStatus: isOverallEligible ? 'ELIGIBLE' : 'INELIGIBLE',
    };

    onUpdateStudent(updated);
    setSaveSuccessMsg('Student profile and eligibility record updated successfully!');
    setTimeout(() => setSaveSuccessMsg(''), 4000);
  };

  // Export Evaluation Summary CSV
  const handleExportTranscript = () => {
    const rows = evaluatedPrograms.map((prog) => ({
      StudentName: name,
      Email: email,
      Major: major,
      GPA: numGpa,
      ProgramTitle: prog.title,
      EligibilityStatus: prog.isEligible ? 'ELIGIBLE' : 'INELIGIBLE',
      FundingPct: prog.isEligible ? `${prog.fundingPct}%` : '0%',
      Value: prog.isEligible ? prog.valueAmount : '$0',
      CriteriaMetRatio: `${prog.metCrit} / ${prog.totalCrit}`,
    }));

    exportToCSV(rows, `eligibility_report_${name.replace(/\s+/g, '_')}_${Date.now()}.csv`);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <h2 className="text-base font-bold text-slate-900">Student Profile & Scholarship Eligibility Form</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Input or review a student's academic credentials, financial status, and co-curricular records to verify real-time scholarship eligibility and qualification requirements.
          </p>
        </div>

        {/* Student Selector Dropdown */}
        <div className="flex items-center space-x-2 shrink-0">
          <span className="text-xs font-semibold text-slate-600">Select Student:</span>
          <select
            value={studentId}
            onChange={handleStudentSwitch}
            className="px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer shadow-2xs"
          >
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.major}) — GPA {s.gpa.toFixed(2)}
              </option>
            ))}
            <option value="custom">+ Evaluate New Applicant Candidate</option>
          </select>
        </div>
      </div>

      {saveSuccessMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center space-x-2 shadow-2xs animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{saveSuccessMsg}</span>
        </div>
      )}

      {/* Main Grid: Form Inputs (Left) + Real-Time Eligibility Verdict (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Form: Profile Input Fields (7 columns) */}
        <form onSubmit={handleSaveStudent} className="lg:col-span-7 space-y-5">
          {/* Section 1: Basic Identity */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center space-x-2 pb-3 border-b border-slate-100">
              <User className="w-4 h-4 text-emerald-600" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                1. Student Identity & Program Info
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500 font-medium"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">University Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500 font-medium"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Major Discipline</label>
                <input
                  type="text"
                  value={major}
                  onChange={(e) => setMajor(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500 font-medium"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Academic Level</label>
                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500 font-medium"
                >
                  <option value="Freshman">Freshman (1st Year)</option>
                  <option value="Sophomore">Sophomore (2nd Year)</option>
                  <option value="Junior">Junior (3rd Year)</option>
                  <option value="Senior">Senior (4th Year)</option>
                  <option value="Graduate">Graduate / Master</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Academic Standing */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center space-x-2 pb-3 border-b border-slate-100">
              <GraduationCap className="w-4 h-4 text-emerald-600" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                2. Academic Performance Credentials
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <div className="flex justify-between font-semibold text-slate-700 mb-1">
                  <span>Cumulative GPA</span>
                  <span className="text-emerald-700 font-bold">{numGpa.toFixed(2)} / 4.0</span>
                </div>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="4.0"
                  value={gpa}
                  onChange={(e) => setGpa(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white font-bold text-slate-900"
                  required
                />
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-700 mb-1">
                  <span>Lecture Attendance</span>
                  <span className="text-emerald-700 font-bold">{numAtt}%</span>
                </div>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={attendancePct}
                  onChange={(e) => setAttendancePct(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white font-bold text-slate-900"
                  required
                />
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-700 mb-1">
                  <span>Weekly Study Commitment</span>
                  <span className="text-emerald-700 font-bold">{weeklyStudyHours} hrs</span>
                </div>
                <input
                  type="number"
                  min="0"
                  max="80"
                  value={weeklyStudyHours}
                  onChange={(e) => setWeeklyStudyHours(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white font-bold text-slate-900"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Co-Curricular & Research */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center space-x-2 pb-3 border-b border-slate-100">
              <Award className="w-4 h-4 text-emerald-600" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                3. Co-Curricular & Research Scores
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Extracurricular Rating (0-100)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={extracurricularScore}
                  onChange={(e) => setExtracurricularScore(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Research / Capstone Score</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={researchScore}
                  onChange={(e) => setResearchScore(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Community Service (Hours)</label>
                <input
                  type="number"
                  min="0"
                  max="200"
                  value={communityHours}
                  onChange={(e) => setCommunityHours(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white font-bold text-slate-900"
                />
              </div>
            </div>
          </div>

          {/* Section 4: Financial Need & Disciplinary Status */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center space-x-2 pb-3 border-b border-slate-100">
              <DollarSign className="w-4 h-4 text-emerald-600" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                4. Financial Background & Disciplinary Record
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Annual Family Income ($)</label>
                <input
                  type="number"
                  step="1000"
                  min="0"
                  value={familyIncome}
                  onChange={(e) => setFamilyIncome(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Active Course Backlogs / Failures</label>
                <input
                  type="number"
                  min="0"
                  max="10"
                  value={activeBacklogs}
                  onChange={(e) => setActiveBacklogs(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white font-bold text-slate-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
              <label className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={needBasedAid}
                  onChange={(e) => setNeedBasedAid(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded-sm focus:ring-emerald-500 cursor-pointer"
                />
                <span className="font-semibold text-slate-800">Financial Aid Applicant</span>
              </label>

              <label className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={firstGen}
                  onChange={(e) => setFirstGen(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded-sm focus:ring-emerald-500 cursor-pointer"
                />
                <span className="font-semibold text-slate-800">First-Gen Student</span>
              </label>

              <label className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={cleanConduct}
                  onChange={(e) => setCleanConduct(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded-sm focus:ring-emerald-500 cursor-pointer"
                />
                <span className="font-semibold text-slate-800">Clean Conduct Record</span>
              </label>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={handleExportTranscript}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 bg-white font-bold text-xs hover:bg-slate-50 transition-colors flex items-center space-x-1.5 cursor-pointer shadow-xs"
            >
              <Download className="w-4 h-4 text-slate-500" />
              <span>Export Eligibility Transcript (CSV)</span>
            </button>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center space-x-1.5 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save Profile & Update Eligibility</span>
            </button>
          </div>
        </form>

        {/* Right Panel: Real-Time Eligibility Verdict & Criteria Breakdown (5 columns) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Main Verdict Card */}
          <div
            className={`p-5 rounded-2xl border shadow-sm transition-all ${
              isOverallEligible
                ? 'bg-gradient-to-br from-emerald-500 via-teal-600 to-emerald-700 text-white border-emerald-400'
                : 'bg-gradient-to-br from-amber-500 via-amber-600 to-rose-600 text-white border-amber-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-xs text-[10px] font-extrabold tracking-wider uppercase">
                Real-Time Eligibility Decision
              </span>
              <Sparkles className="w-5 h-5 text-amber-200" />
            </div>

            <div className="mt-4">
              <h3 className="text-2xl font-black flex items-center gap-2">
                {isOverallEligible ? (
                  <>
                    <CheckCircle2 className="w-7 h-7 text-emerald-200 shrink-0" />
                    <span>ELIGIBLE FOR SCHOLARSHIP</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-7 h-7 text-amber-200 shrink-0" />
                    <span>CURRENTLY INELIGIBLE</span>
                  </>
                )}
              </h3>

              <p className="text-xs text-emerald-50/90 mt-1 font-medium leading-relaxed">
                {isOverallEligible
                  ? `Student ${name || 'Candidate'} satisfies criteria for ${eligiblePrograms.length} scholarship tier(s). Highest qualification: ${highestAward?.title}.`
                  : `Student ${name || 'Candidate'} does not currently meet all required criteria threshold combinations. Review the deficiency gap analysis below.`}
              </p>
            </div>

            {/* Highest Award Summary Box */}
            {highestAward && (
              <div className="mt-4 p-3.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-wider font-semibold opacity-80">Highest Award Tier</div>
                  <div className="text-sm font-bold mt-0.5">{highestAward.title}</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-black text-amber-200">{highestAward.fundingPct}% Tuition</div>
                  <div className="text-[11px] font-medium opacity-90">{highestAward.valueAmount}</div>
                </div>
              </div>
            )}
          </div>

          {/* Program-by-Program Breakdown */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Program Criteria Breakdown Matrix
              </h3>
              <span className="text-[10px] text-slate-500 font-semibold">
                {eligiblePrograms.length} of {programs.length} Tiers Qualified
              </span>
            </div>

            <div className="space-y-3.5">
              {evaluatedPrograms.map((prog) => (
                <div
                  key={prog.id}
                  className={`p-3.5 rounded-xl border transition-all ${
                    prog.isEligible
                      ? 'bg-emerald-50/50 border-emerald-200'
                      : 'bg-slate-50/70 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {prog.isEligible ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      <h4 className="text-xs font-bold text-slate-900">{prog.title}</h4>
                    </div>

                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        prog.isEligible
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {prog.isEligible ? `${prog.fundingPct}% Cover` : `${prog.metCrit}/${prog.totalCrit} Met`}
                    </span>
                  </div>

                  {/* Criteria Checklist */}
                  <div className="mt-2.5 space-y-1.5 pt-2 border-t border-slate-100 text-[11px]">
                    {prog.criteria.map((c, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center space-x-1.5">
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              c.met ? 'bg-emerald-500' : 'bg-rose-500'
                            }`}
                          />
                          <span className={c.met ? 'text-slate-700 font-medium' : 'text-slate-500'}>
                            {c.label}
                          </span>
                        </div>
                        <div className="font-mono text-[10px] flex items-center space-x-1">
                          <span className={c.met ? 'text-emerald-700 font-bold' : 'text-rose-600 font-semibold'}>
                            {c.current}
                          </span>
                          <span className="text-slate-400">/ {c.target}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
