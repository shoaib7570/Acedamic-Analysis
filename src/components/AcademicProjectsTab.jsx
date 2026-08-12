import React, { useState } from 'react';
import {
  BookOpen,
  FolderGit2,
  Plus,
  CheckCircle2,
  Github,
  ExternalLink,
  Code2,
} from 'lucide-react';
import { ProjectHealthD3 } from './ProjectHealthD3';

export const AcademicProjectsTab = ({ student, onUpdateStudent }) => {
  const [newCourseName, setNewCourseName] = useState('');
  const [newCourseCode, setNewCourseCode] = useState('');
  const [newCourseCredits, setNewCourseCredits] = useState(3);
  const [newCourseScore, setNewCourseScore] = useState(88);
  const [showAddCourse, setShowAddCourse] = useState(false);

  const [newProjectTitle, setNewProjectTitle] = useState('');
  const [newProjectDeadline, setNewProjectDeadline] = useState('2026-09-15');
  const [newProjectGithubUrl, setNewProjectGithubUrl] = useState('');
  const [showAddProject, setShowAddProject] = useState(false);

  const [editingGithubId, setEditingGithubId] = useState(null);
  const [editingGithubUrl, setEditingGithubUrl] = useState('');
  const [selectedHealthProject, setSelectedHealthProject] = useState(null);

  if (!student) return null;

  const handleAddCourse = (e) => {
    e.preventDefault();
    if (!newCourseName || !newCourseCode) return;

    let grade = 'B';
    if (newCourseScore >= 93) grade = 'A';
    else if (newCourseScore >= 90) grade = 'A-';
    else if (newCourseScore >= 87) grade = 'B+';
    else if (newCourseScore >= 83) grade = 'B';
    else if (newCourseScore >= 80) grade = 'B-';
    else if (newCourseScore >= 75) grade = 'C+';
    else grade = 'C';

    const newCourse = {
      id: `c-${Date.now()}`,
      code: newCourseCode.toUpperCase(),
      name: newCourseName,
      credits: newCourseCredits,
      scorePct: newCourseScore,
      grade,
      instructor: 'Faculty Member',
    };

    const updatedCourses = [...(student.courses || []), newCourse];

    // Recalculate GPA
    const totalCredits = updatedCourses.reduce((acc, c) => acc + c.credits, 0);
    const weightedPoints = updatedCourses.reduce((acc, c) => {
      let pts = 3.0;
      if (c.grade === 'A') pts = 4.0;
      else if (c.grade === 'A-') pts = 3.7;
      else if (c.grade === 'B+') pts = 3.3;
      else if (c.grade === 'B') pts = 3.0;
      else if (c.grade === 'B-') pts = 2.7;
      else if (c.grade === 'C+') pts = 2.3;
      else pts = 2.0;
      return acc + pts * c.credits;
    }, 0);

    const newGpa = Number((weightedPoints / totalCredits).toFixed(2));

    onUpdateStudent({
      ...student,
      courses: updatedCourses,
      gpa: newGpa,
    });

    setNewCourseName('');
    setNewCourseCode('');
    setShowAddCourse(false);
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newProjectTitle) return;

    const newProj = {
      id: `p-${Date.now()}`,
      title: newProjectTitle,
      courseCode: student.courses?.[0]?.code || 'CS 301',
      deadline: newProjectDeadline,
      status: 'In Progress',
      leadStudent: student.name,
      progressPct: 15,
      githubUrl: newProjectGithubUrl.trim() || undefined,
    };

    onUpdateStudent({
      ...student,
      projects: [...(student.projects || []), newProj],
    });

    setNewProjectTitle('');
    setNewProjectGithubUrl('');
    setShowAddProject(false);
  };

  const saveGithubUrl = (projectId, url) => {
    const updated = (student.projects || []).map((p) => {
      if (p.id === projectId) {
        return {
          ...p,
          githubUrl: url.trim() || undefined,
        };
      }
      return p;
    });

    onUpdateStudent({ ...student, projects: updated });
    setEditingGithubId(null);
    setEditingGithubUrl('');
  };

  const getRepoPath = (url) => {
    if (!url) return null;
    try {
      const clean = url.replace(/https?:\/\/(www\.)?github\.com\//, '').replace(/\/$/, '');
      return clean || url;
    } catch {
      return url;
    }
  };

  const toggleProjectStatus = (projectId) => {
    const updated = (student.projects || []).map((p) => {
      if (p.id === projectId) {
        const isDone = p.status === 'Completed';
        return {
          ...p,
          status: isDone ? 'In Progress' : 'Completed',
          progressPct: isDone ? 50 : 100,
        };
      }
      return p;
    });

    onUpdateStudent({ ...student, projects: updated });
  };

  return (
    <div className="space-y-6">
      {/* Student Profile Overview Header */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-lg shadow-2xs">
            {student.name.charAt(0)}
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">{student.name}</h2>
            <p className="text-xs text-slate-500">
              {student.major} • {student.year} • {student.email}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4 border-t md:border-t-0 pt-3 md:pt-0 border-slate-100">
          <div className="text-center px-3 border-r border-slate-200">
            <p className="text-[10px] uppercase font-bold text-slate-400">GPA</p>
            <p className="text-xl font-bold text-slate-900">{student.gpa.toFixed(2)}</p>
          </div>
          <div className="text-center px-3 border-r border-slate-200">
            <p className="text-[10px] uppercase font-bold text-slate-400">Total Credits</p>
            <p className="text-xl font-bold text-slate-900">
              {(student.courses || []).reduce((acc, c) => acc + c.credits, 0)}
            </p>
          </div>
          <div className="text-center px-3">
            <p className="text-[10px] uppercase font-bold text-slate-400">Active Projects</p>
            <p className="text-xl font-bold text-emerald-600">{(student.projects || []).length}</p>
          </div>
        </div>
      </div>

      {/* Grid: Courses Breakdown + Project Milestones */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Course Grades Section */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-900">Enrolled Courses & Academic Performance</h3>
            </div>
            <button
              onClick={() => setShowAddCourse(!showAddCourse)}
              className="px-2.5 py-1 rounded-md bg-emerald-600 text-white text-xs font-medium hover:bg-emerald-700 transition-colors flex items-center cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 mr-1" /> Add Course
            </button>
          </div>

          {showAddCourse && (
            <form onSubmit={handleAddCourse} className="p-4 bg-emerald-50/50 border-b border-emerald-100 space-y-3">
              <p className="text-xs font-semibold text-emerald-900">Add New Academic Record</p>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-600 mb-1">Course Code</label>
                  <input
                    type="text"
                    placeholder="e.g. CS 305"
                    value={newCourseCode}
                    onChange={(e) => setNewCourseCode(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-slate-600 mb-1">Course Name</label>
                  <input
                    type="text"
                    placeholder="e.g. JavaScript Systems"
                    value={newCourseName}
                    onChange={(e) => setNewCourseName(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-slate-600 mb-1">Credits</label>
                  <input
                    type="number"
                    min="1"
                    max="6"
                    value={newCourseCredits}
                    onChange={(e) => setNewCourseCredits(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-slate-600 mb-1">Score %</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={newCourseScore}
                    onChange={(e) => setNewCourseScore(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowAddCourse(false)}
                  className="px-3 py-1 rounded-md text-xs text-slate-600 hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3 py-1 rounded-md bg-emerald-600 text-white text-xs font-medium hover:bg-emerald-700"
                >
                  Save Course
                </button>
              </div>
            </form>
          )}

          <div className="divide-y divide-slate-100">
            {(student.courses || []).map((course) => (
              <div key={course.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-sm bg-slate-100 text-slate-800 border border-slate-200">
                      {course.code}
                    </span>
                    <span className="text-xs font-bold text-slate-900">{course.name}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    {course.credits} Credits • Instructor: {course.instructor}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-sm font-bold text-slate-900">{course.scorePct}%</span>
                  <span className="ml-2 px-2 py-0.5 rounded-md text-xs font-bold bg-emerald-100 text-emerald-800">
                    {course.grade}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project Milestones Section */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <FolderGit2 className="w-4 h-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-900">Project Milestones & Capstone Progress</h3>
            </div>
            <button
              onClick={() => setShowAddProject(!showAddProject)}
              className="px-2.5 py-1 rounded-md bg-emerald-600 text-white text-xs font-medium hover:bg-emerald-700 transition-colors flex items-center cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 mr-1" /> New Project
            </button>
          </div>

          {showAddProject && (
            <form onSubmit={handleAddProject} className="p-4 bg-emerald-50/50 border-b border-emerald-100 space-y-3">
              <p className="text-xs font-semibold text-emerald-900">Create New Project Milestone</p>
              <div className="space-y-2 text-xs">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-600 mb-1">Project Title</label>
                  <input
                    type="text"
                    placeholder="e.g. JavaScript Analysis Dashboard"
                    value={newProjectTitle}
                    onChange={(e) => setNewProjectTitle(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-slate-600 mb-1">Deadline Date</label>
                  <input
                    type="date"
                    value={newProjectDeadline}
                    onChange={(e) => setNewProjectDeadline(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-slate-600 mb-1 flex items-center justify-between">
                    <span className="flex items-center gap-1">
                      <Github className="w-3 h-3 text-slate-700" />
                      <span>GitHub Repository URL</span>
                    </span>
                    <span className="text-[9px] text-slate-400 font-normal">Optional</span>
                  </label>
                  <input
                    type="url"
                    placeholder="https://github.com/username/project-repo"
                    value={newProjectGithubUrl}
                    onChange={(e) => setNewProjectGithubUrl(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white font-mono text-xs text-slate-800"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowAddProject(false)}
                  className="px-3 py-1 rounded-md text-xs text-slate-600 hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3 py-1 rounded-md bg-emerald-600 text-white text-xs font-medium hover:bg-emerald-700"
                >
                  Save Project
                </button>
              </div>
            </form>
          )}

          <div className="divide-y divide-slate-100 p-2 space-y-2">
            {(student.projects || []).map((p) => {
              const isDone = p.status === 'Completed';

              return (
                <div
                  key={p.id}
                  className={`p-3.5 rounded-lg border transition-colors ${
                    isDone ? 'bg-slate-50 border-slate-200' : 'bg-white border-slate-200 shadow-2xs'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-bold text-slate-900">{p.title}</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-xs bg-slate-100 text-slate-600">
                          {p.courseCode}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">
                        Lead: {p.leadStudent} • Deadline: <span className="font-semibold">{p.deadline}</span>
                      </p>
                    </div>

                    <button
                      onClick={() => toggleProjectStatus(p.id)}
                      className={`px-2.5 py-1 rounded-md text-[10px] font-semibold flex items-center transition-colors cursor-pointer ${
                        isDone
                          ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                          : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      {p.status}
                    </button>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-3">
                    <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                      <span>Milestone Completion</span>
                      <span className="font-bold text-slate-800">{p.progressPct}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all ${
                          isDone ? 'bg-emerald-600' : 'bg-indigo-600'
                        }`}
                        style={{ width: `${p.progressPct}%` }}
                      />
                    </div>
                  </div>

                  {/* GitHub Repository Link & Controls */}
                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                    {p.githubUrl ? (
                      <div className="flex items-center space-x-2 text-[11px] w-full justify-between">
                        <div className="flex items-center space-x-1.5 min-w-0">
                          <Github className="w-3.5 h-3.5 text-slate-800 shrink-0" />
                          <a
                            href={p.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-slate-700 hover:text-emerald-700 hover:underline inline-flex items-center gap-1 font-medium truncate max-w-[210px]"
                            title={p.githubUrl}
                          >
                            <span>{getRepoPath(p.githubUrl)}</span>
                            <ExternalLink className="w-3 h-3 shrink-0 opacity-70" />
                          </a>
                          <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-100 text-slate-600 font-mono font-semibold">
                            main
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            setEditingGithubId(p.id);
                            setEditingGithubUrl(p.githubUrl || '');
                          }}
                          className="text-[10px] text-slate-400 hover:text-slate-600 cursor-pointer font-medium hover:underline shrink-0"
                        >
                          Edit
                        </button>
                      </div>
                    ) : editingGithubId === p.id ? (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          saveGithubUrl(p.id, editingGithubUrl);
                        }}
                        className="flex items-center gap-1.5 w-full"
                      >
                        <Github className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                        <input
                          type="url"
                          placeholder="https://github.com/org/repo"
                          value={editingGithubUrl}
                          onChange={(e) => setEditingGithubUrl(e.target.value)}
                          className="text-xs px-2 py-1 border border-slate-300 rounded w-full font-mono bg-white text-slate-800"
                          autoFocus
                        />
                        <button
                          type="submit"
                          className="px-2 py-1 bg-emerald-600 text-white rounded text-[10px] font-bold shrink-0 hover:bg-emerald-700 cursor-pointer"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingGithubId(null)}
                          className="px-2 py-1 bg-slate-200 text-slate-700 rounded text-[10px] font-medium shrink-0 hover:bg-slate-300 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </form>
                    ) : (
                      <button
                        onClick={() => {
                          setEditingGithubId(p.id);
                          setEditingGithubUrl(p.githubUrl || '');
                        }}
                        className="text-[11px] text-slate-500 hover:text-emerald-700 inline-flex items-center gap-1.5 transition-colors cursor-pointer font-medium"
                      >
                        <Github className="w-3.5 h-3.5 text-slate-500" />
                        <span>+ Link GitHub Repository</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* D3 Project Health Metrics & Commit Heatmap Component */}
      <ProjectHealthD3
        student={student}
        selectedProject={selectedHealthProject}
        onSelectProject={(proj) => setSelectedHealthProject(proj)}
      />
    </div>
  );
};
