import React, { useState } from 'react';
import {
  Award,
  Sliders,
  CheckCircle2,
  Download,
  ShieldCheck,
} from 'lucide-react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
} from 'recharts';

export const ScholarshipTab = ({
  students,
  selectedStudent,
  onSelectStudent,
  onExportScholarshipListCSV,
  onNavigateTab,
}) => {
  // Custom interactive weight sliders
  const [gpaWeight, setGpaWeight] = useState(45);
  const [extraWeight, setExtraWeight] = useState(25);
  const [researchWeight, setResearchWeight] = useState(15);
  const [communityWeight, setCommunityWeight] = useState(15);

  // Compute live scores based on adjustable weights
  const evaluatedList = (students || []).map((s) => {
    const normGPA = (s.gpa / 4.0) * 100;
    const normCommunity = Math.min(100, (s.communityHours / 50) * 100);

    const totalWeight = gpaWeight + extraWeight + researchWeight + communityWeight || 100;

    const compositeScore = Number(
      (
        (normGPA * (gpaWeight / totalWeight)) +
        (s.extracurricularScore * (extraWeight / totalWeight)) +
        (s.researchScore * (researchWeight / totalWeight)) +
        (normCommunity * (communityWeight / totalWeight))
      ).toFixed(1)
    );

    let award = 'Not Qualified';
    let fundingPct = 0;

    if (compositeScore >= 88 && s.gpa >= 3.6) {
      award = 'Presidential Honor Gold Grant';
      fundingPct = 100;
    } else if (compositeScore >= 78 && s.gpa >= 3.3) {
      award = "Dean's Academic Excellence Award";
      fundingPct = 60;
    } else if (compositeScore >= 68 && s.gpa >= 3.0) {
      award = 'STEM & Leadership Fellowship';
      fundingPct = 35;
    } else if (compositeScore >= 58) {
      award = 'Merit Growth Grant';
      fundingPct = 15;
    }

    return {
      ...s,
      calculatedScore: compositeScore,
      awardTier: award,
      fundingPct,
    };
  });

  // Sort descending by score
  evaluatedList.sort((a, b) => b.calculatedScore - a.calculatedScore);

  // Selected student radar data
  const currStudent = selectedStudent || students[0];
  const selNormGPA = currStudent ? Number(((currStudent.gpa / 4.0) * 100).toFixed(0)) : 80;
  const selNormComm = currStudent ? Math.min(100, Math.round((currStudent.communityHours / 50) * 100)) : 60;

  const radarData = currStudent
    ? [
        { subject: 'Academic GPA', Score: selNormGPA, fullMark: 100 },
        { subject: 'Extracurricular', Score: currStudent.extracurricularScore, fullMark: 100 },
        { subject: 'Research / Projects', Score: currStudent.researchScore, fullMark: 100 },
        { subject: 'Community Service', Score: selNormComm, fullMark: 100 },
        { subject: 'Lecture Attendance', Score: currStudent.attendancePct, fullMark: 100 },
      ]
    : [];

  return (
    <div className="space-y-6">
      {/* Top Banner & Export Bar */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-amber-600" />
            <h2 className="text-base font-bold text-slate-900">Scholarship Decision & Funding Allocation Engine</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-xl">
            Interactive multi-criteria evaluation engine powered by JavaScript data models.
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          {onNavigateTab && (
            <button
              onClick={() => onNavigateTab('eligibility')}
              className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 shadow-xs transition-colors flex items-center cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 mr-1.5" /> Eligibility & Profile Form
            </button>
          )}

          <button
            onClick={onExportScholarshipListCSV}
            className="px-4 py-2 rounded-lg bg-amber-600 text-white font-bold text-xs hover:bg-amber-700 shadow-xs transition-colors flex items-center cursor-pointer"
          >
            <Download className="w-4 h-4 mr-1.5" /> Export Awardees CSV
          </button>
        </div>
      </div>

      {/* Main Grid: Weight Sliders + Radar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive Evaluation Criterion Weight Sliders */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center space-x-2">
              <Sliders className="w-4 h-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-900">Evaluation Criteria Weights</h3>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <div className="flex justify-between font-semibold text-slate-700 mb-1">
                <span>Academic GPA Weight</span>
                <span className="text-emerald-700 font-bold">{gpaWeight}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="80"
                value={gpaWeight}
                onChange={(e) => setGpaWeight(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-semibold text-slate-700 mb-1">
                <span>Extracurricular Score Weight</span>
                <span className="text-emerald-700 font-bold">{extraWeight}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={extraWeight}
                onChange={(e) => setExtraWeight(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-semibold text-slate-700 mb-1">
                <span>Research & Projects Weight</span>
                <span className="text-emerald-700 font-bold">{researchWeight}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={researchWeight}
                onChange={(e) => setResearchWeight(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-semibold text-slate-700 mb-1">
                <span>Community Service Hours Weight</span>
                <span className="text-emerald-700 font-bold">{communityWeight}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={communityWeight}
                onChange={(e) => setCommunityWeight(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Selected Student Holistic Profile Radar Chart */}
        <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-slate-900">
                Holistic Competency Radar: {currStudent?.name}
              </h3>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#475569' }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                  <Radar name={currStudent?.name} dataKey="Score" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.4} />
                  <Tooltip contentStyle={{ fontSize: '12px', borderRadius: '8px' }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Evaluated Ranking Roster Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Ranked Scholarship Candidates</h3>
            <p className="text-xs text-slate-500">Sorted by live composite recommendation score</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-500 font-semibold uppercase tracking-wider text-[10px] border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Rank</th>
                <th className="px-4 py-3">Student Name</th>
                <th className="px-4 py-3">Major</th>
                <th className="px-4 py-3">GPA</th>
                <th className="px-4 py-3">Composite Score</th>
                <th className="px-4 py-3">Award Allocation</th>
                <th className="px-4 py-3">Funding %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {evaluatedList.map((item, idx) => {
                const isAwarded = item.fundingPct > 0;

                return (
                  <tr
                    key={item.id}
                    onClick={() => onSelectStudent(item.id)}
                    className="hover:bg-slate-50 cursor-pointer transition-colors"
                  >
                    <td className="px-4 py-3 font-mono font-bold text-slate-500">#{idx + 1}</td>
                    <td className="px-4 py-3 font-semibold text-slate-900">{item.name}</td>
                    <td className="px-4 py-3 text-slate-600">{item.major}</td>
                    <td className="px-4 py-3 font-bold text-slate-900">{item.gpa.toFixed(2)}</td>
                    <td className="px-4 py-3 font-bold text-amber-700">{item.calculatedScore} /100</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          isAwarded ? 'bg-amber-100 text-amber-900' : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {isAwarded && <CheckCircle2 className="w-3 h-3 mr-1 text-amber-600" />}
                        {item.awardTier}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-extrabold text-slate-900">{item.fundingPct}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
