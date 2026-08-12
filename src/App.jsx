import React, { useState, useEffect } from 'react';
import { INITIAL_STUDENTS } from './data/mockData';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { OverviewTab } from './components/OverviewTab';
import { StudentListTab } from './components/StudentListTab';
import { AcademicProjectsTab } from './components/AcademicProjectsTab';
import { SchedulingTab } from './components/SchedulingTab';
import { ScholarshipTab } from './components/ScholarshipTab';
import { AIReportTab } from './components/AIReportTab';
import { StudentEligibilityForm } from './components/StudentEligibilityForm';
import { StudentFormModal } from './components/StudentFormModal';
import { AuthModal } from './components/AuthModal';
import { exportToCSV } from './utils/exportUtils';

export default function App() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [selectedStudentId, setSelectedStudentId] = useState(INITIAL_STUDENTS[0].id);
  const [activeTab, setActiveTab] = useState('overview');
  const [analyticsResult, setAnalyticsResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Authentication State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'create'
  const [currentUser, setCurrentUser] = useState(null);

  const selectedStudent = students.find((s) => s.id === selectedStudentId) || students[0];

  // Execute analytics pipeline on backend
  const runAnalytics = async (customStudents) => {
    setIsAnalyzing(true);
    const payloadStudents = customStudents || students;

    try {
      const res = await fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ students: payloadStudents, targetScholarships: 3 }),
      });

      if (res.ok) {
        const data = await res.json();
        setAnalyticsResult(data);

        if (data.students && Array.isArray(data.students)) {
          const merged = payloadStudents.map((st) => {
            const pyData = data.students.find((ps) => ps.id === st.id);
            if (pyData) {
              return {
                ...st,
                predictedGPA: pyData.predictedGPA,
                riskLevel: pyData.riskLevel,
                riskScore: pyData.riskScore,
                scholarshipScore: pyData.scholarshipScore,
                scholarshipAward: pyData.scholarshipAward,
                fundingPercentage: pyData.fundingPercentage,
                recommendation: pyData.recommendation,
              };
            }
            return st;
          });
          setStudents(merged);
        }
      }
    } catch (err) {
      console.error('Failed to run analytics API:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Run analytics on initial mount
  useEffect(() => {
    runAnalytics();
  }, []);

  // Update specific student
  const handleUpdateStudent = (updatedStudent) => {
    const nextList = students.map((s) => (s.id === updatedStudent.id ? updatedStudent : s));
    setStudents(nextList);
    runAnalytics(nextList);
  };

  // Add new student
  const handleAddStudent = (newStudent) => {
    const nextList = [newStudent, ...students];
    setStudents(nextList);
    setSelectedStudentId(newStudent.id);
    runAnalytics(nextList);
  };

  const handleExportScholarshipCSV = () => {
    const recipients = (analyticsResult?.students || students).map((s) => ({
      Name: s.name,
      Major: s.major,
      GPA: s.gpa,
      ScholarshipScore: s.scholarshipScore || 85,
      AwardTier: s.scholarshipAward || 'Qualified',
      FundingPct: s.fundingPercentage || 50,
      Recommendation: s.recommendation || 'On track',
    }));
    exportToCSV(recipients, `scholarship_recipients_matrix_${Date.now()}.csv`);
  };

  const handleOpenLogin = () => {
    setAuthMode('login');
    setIsAuthModalOpen(true);
  };

  const handleOpenCreateUser = () => {
    setAuthMode('create');
    setIsAuthModalOpen(true);
  };

  const handleAuthSuccess = (userData) => {
    setCurrentUser(userData);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const atRiskCount = students.filter((s) => s.riskLevel && s.riskLevel !== 'Low Risk / On Track').length;
  const scholarshipCount = students.filter((s) => s.fundingPercentage && s.fundingPercentage > 0).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col">
      {/* Top Header */}
      <Header
        onOpenAddModal={() => setIsModalOpen(true)}
        onOpenLoginModal={handleOpenLogin}
        onOpenCreateUserModal={handleOpenCreateUser}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Main Tab Navigation */}
      <Navigation
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
        scholarshipCount={scholarshipCount}
        atRiskCount={atRiskCount}
        studentCount={students.length}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'overview' && (
          <OverviewTab
            students={students}
            analyticsResult={analyticsResult}
            selectedStudent={selectedStudent}
            onSelectStudent={(id) => setSelectedStudentId(id)}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'students' && (
          <StudentListTab
            students={students}
            onSelectStudent={(id) => {
              setSelectedStudentId(id);
              setActiveTab('academics');
            }}
            onOpenAddModal={() => setIsModalOpen(true)}
          />
        )}

        {activeTab === 'eligibility' && (
          <StudentEligibilityForm
            students={students}
            selectedStudent={selectedStudent}
            onSelectStudent={(id) => setSelectedStudentId(id)}
            onUpdateStudent={handleUpdateStudent}
          />
        )}

        {activeTab === 'academics' && (
          <AcademicProjectsTab
            student={selectedStudent}
            onUpdateStudent={handleUpdateStudent}
          />
        )}

        {activeTab === 'scheduling' && (
          <SchedulingTab
            student={selectedStudent}
            onUpdateStudent={handleUpdateStudent}
          />
        )}

        {activeTab === 'scholarship' && (
          <ScholarshipTab
            students={students}
            selectedStudent={selectedStudent}
            onSelectStudent={(id) => setSelectedStudentId(id)}
            onExportScholarshipListCSV={handleExportScholarshipCSV}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'ai-report' && (
          <AIReportTab student={selectedStudent} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-slate-500">
          Student Academic Performance & Scholarship Decision Engine
        </div>
      </footer>

      {/* Add Student Data Modal */}
      <StudentFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddStudent={handleAddStudent}
      />

      {/* Auth Modal (Login / Create User) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        initialMode={authMode}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />
    </div>
  );
}
