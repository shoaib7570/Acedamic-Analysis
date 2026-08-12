import React, { useState } from 'react';
import {
  FileText,
  Sparkles,
  Download,
  Copy,
  Check,
  RefreshCw,
} from 'lucide-react';
import { exportElementToPDF, exportToCSV } from '../utils/exportUtils';

export const AIReportTab = ({ student }) => {
  const [reportText, setReportText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!student) return null;

  const generateReport = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/ai-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: student.name,
          major: student.major,
          gpa: student.gpa,
          scholarshipScore: student.scholarshipScore || 85,
          riskLevel: student.riskLevel || 'Low Risk',
          courses: student.courses,
          exams: student.exams,
          projects: student.projects,
        }),
      });

      const data = await res.json();
      if (data.report) {
        setReportText(data.report);
      } else {
        setReportText('Failed to generate AI performance report. Please check server logs.');
      }
    } catch (err) {
      console.error('Error generating AI report:', err);
      setReportText('Error connecting to AI server route. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    if (!reportText) return;
    navigator.clipboard.writeText(reportText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadPDF = () => {
    exportElementToPDF('printable-ai-report-container', `${student.name.replace(/\s+/g, '_')}_Academic_Report.pdf`);
  };

  return (
    <div className="space-y-6">
      {/* Action Header Banner */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-sky-600" />
            <h2 className="text-base font-bold text-slate-900">Executive Intelligence Report Generator</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-xl">
            Synthesizes academic performance metrics, course grades, exam schedules, and scholarship criteria into an executive academic report.
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={generateReport}
            disabled={isGenerating}
            className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 shadow-xs transition-colors flex items-center cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${isGenerating ? 'animate-spin' : ''}`} />
            {isGenerating ? 'Generating Report...' : 'Generate Automated Report'}
          </button>

          {reportText && (
            <>
              <button
                onClick={downloadPDF}
                className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors cursor-pointer flex items-center"
                title="Export PDF Report"
              >
                <Download className="w-3.5 h-3.5 mr-1 text-emerald-600" /> Export PDF
              </button>

              <button
                onClick={copyToClipboard}
                className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors cursor-pointer flex items-center"
              >
                {copied ? <Check className="w-3.5 h-3.5 mr-1 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 mr-1 text-slate-500" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Report Document Output Area */}
      {reportText ? (
        <div
          id="printable-ai-report-container"
          className="bg-white p-8 rounded-xl border border-slate-200 shadow-md space-y-6 text-slate-800"
        >
          {/* Document Printable Header */}
          <div className="border-b-2 border-slate-900 pb-4 flex justify-between items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-700">Official University Academic Intelligence Office</p>
              <h1 className="text-xl font-extrabold text-slate-900 mt-0.5">Academic Performance & Scholarship Assessment Report</h1>
              <p className="text-xs text-slate-500 mt-1">Generated for: <span className="font-bold text-slate-900">{student.name}</span> ({student.major})</p>
            </div>

            <div className="text-right text-xs">
              <p className="font-semibold text-slate-900">Report Ref: #AIR-{Date.now().toString().slice(-6)}</p>
              <p className="text-slate-500">Date: {new Date().toLocaleDateString()}</p>
            </div>
          </div>

          {/* Quick Stats Summary Bar in Document */}
          <div className="grid grid-cols-4 gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200 text-center text-xs">
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400">Current GPA</p>
              <p className="text-sm font-bold text-slate-900">{student.gpa.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400">Study Hours</p>
              <p className="text-sm font-bold text-slate-900">{student.weeklyStudyHours} hrs/wk</p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400">Scholarship Score</p>
              <p className="text-sm font-bold text-amber-700">{student.scholarshipScore || 85}/100</p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400">Risk Profile</p>
              <p className="text-sm font-bold text-emerald-700">{student.riskLevel || 'Low Risk'}</p>
            </div>
          </div>

          {/* Main Content Body */}
          <div className="prose prose-slate prose-sm max-w-none space-y-4 text-xs leading-relaxed">
            {reportText.split('\n\n').map((paragraph, idx) => {
              if (paragraph.startsWith('###') || paragraph.startsWith('##') || paragraph.startsWith('#')) {
                return (
                  <h3 key={idx} className="text-sm font-bold text-slate-900 mt-4 mb-2 pb-1 border-b border-slate-100 flex items-center">
                    <Sparkles className="w-3.5 h-3.5 mr-1.5 text-emerald-600 inline" />
                    {paragraph.replace(/#/g, '').trim()}
                  </h3>
                );
              }
              return (
                <p key={idx} className="text-slate-700 text-xs leading-relaxed">
                  {paragraph}
                </p>
              );
            })}
          </div>

          {/* Report Footer */}
          <div className="pt-6 border-t border-slate-200 text-[10px] text-slate-400 flex justify-between items-center">
            <p>Confidential • Prepared for Academic Review Committee & Scholarship Board</p>
            <p>Powered by Academic Data Pipeline & Analytics Engine</p>
          </div>
        </div>
      ) : (
        <div className="bg-white p-12 rounded-xl border border-slate-200 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mx-auto">
            <FileText className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">No Automated Report Generated Yet</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
              Click <span className="font-semibold text-emerald-600">"Generate Automated Report"</span> above to synthesize {student.name}'s performance metrics into an executive intelligence report.
            </p>
          </div>
          <button
            onClick={generateReport}
            disabled={isGenerating}
            className="px-5 py-2.5 rounded-lg bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 shadow-xs cursor-pointer"
          >
            {isGenerating ? 'Generating...' : 'Generate Executive Report Now'}
          </button>
        </div>
      )}
    </div>
  );
};
