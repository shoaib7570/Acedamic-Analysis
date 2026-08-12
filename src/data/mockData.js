export const INITIAL_STUDENTS = [
  {
    id: 's101',
    name: 'shoaib raza',
    email: 'grd@university.edu',
    major: 'Computer Science & AI',
    year: 'graduate',
    gpa: 3.92,
    weeklyStudyHours: 24,
    attendancePct: 98,
    extracurricularScore: 92,
    researchScore: 95,
    communityHours: 65,
    courses: [
      { id: 'c1', code: 'CS 301', name: 'Data Mining & Machine Learning', credits: 4, grade: 'A', scorePct: 96, instructor: 'Dr. Alan Turing' },
      { id: 'c2', code: 'CS 312', name: 'Database Systems & Express', credits: 4, grade: 'A', scorePct: 94, instructor: 'Dr. E.F. Codd' },
      { id: 'c3', code: 'MATH 240', name: 'Linear Algebra & JavaScript Optimization', credits: 3, grade: 'A', scorePct: 98, instructor: 'Dr. Carl Gauss' },
      { id: 'c4', code: 'STAT 350', name: 'Statistical Data Analysis (JavaScript)', credits: 3, grade: 'A-', scorePct: 91, instructor: 'Dr. Florence Nightingale' }
    ],
    assignments: [
      { id: 'a1', courseCode: 'CS 301', title: 'JavaScript & Python Analytics Model', dueDate: '2026-08-16', priority: 'High', status: 'In Progress', weightPct: 15 },
      { id: 'a2', courseCode: 'CS 312', title: 'Express JavaScript API Analytics Endpoint Setup', dueDate: '2026-08-19', priority: 'Medium', status: 'Completed', weightPct: 10 },
      { id: 'a3', courseCode: 'STAT 350', title: 'JavaScript Statistical Hypothesis Testing Report', dueDate: '2026-08-22', priority: 'Medium', status: 'Pending', weightPct: 12 }
    ],
    exams: [
      { id: 'e1', courseCode: 'CS 301', title: 'Midterm Exam: Machine Learning Algorithms', date: '2026-08-25', time: '10:00 AM', location: 'Hall A12', prepProgressPct: 80, targetScore: 95 },
      { id: 'e2', courseCode: 'MATH 240', title: 'Matrix Transformations & SVD Final', date: '2026-08-28', time: '02:00 PM', location: 'Science Wing 4', prepProgressPct: 85, targetScore: 98 }
    ],
    projects: [
      { id: 'p1', title: 'Predictive Scholarship Recommendation Pipeline', courseCode: 'CS 301', deadline: '2026-09-02', status: 'In Progress', leadStudent: 'Elena Rostova', progressPct: 75, githubUrl: 'https://github.com/elena-rostova/scholarship-pipeline-js' },
      { id: 'p2', title: 'Automated Academic Reporting Dashboard', courseCode: 'CS 312', deadline: '2026-09-10', status: 'In Progress', leadStudent: 'Elena Rostova', progressPct: 60, githubUrl: 'https://github.com/elena-rostova/academic-reporting-dashboard' }
    ]
  },
  {
    id: 's102',
    name: 'Marcus Vance',
    email: 'marcus.vance@university.edu',
    major: 'Data Science & Analytics',
    year: 'Senior',
    gpa: 3.78,
    weeklyStudyHours: 20,
    attendancePct: 94,
    extracurricularScore: 85,
    researchScore: 82,
    communityHours: 48,
    courses: [
      { id: 'c5', code: 'CS 301', name: 'Data Mining & Machine Learning', credits: 4, grade: 'A-', scorePct: 91, instructor: 'Dr. Alan Turing' },
      { id: 'c6', code: 'STAT 350', name: 'Statistical Data Analysis (JavaScript)', credits: 3, grade: 'A', scorePct: 95, instructor: 'Dr. Florence Nightingale' },
      { id: 'c7', code: 'BUS 410', name: 'Predictive Business Intelligence', credits: 3, grade: 'B+', scorePct: 88, instructor: 'Dr. Michael Porter' }
    ],
    assignments: [
      { id: 'a4', courseCode: 'BUS 410', title: 'Revenue Forecasting & Trend Analysis', dueDate: '2026-08-17', priority: 'High', status: 'Completed', weightPct: 20 },
      { id: 'a5', courseCode: 'CS 301', title: 'JavaScript Data Clustering & Regression Model', dueDate: '2026-08-16', priority: 'High', status: 'In Progress', weightPct: 15 }
    ],
    exams: [
      { id: 'e3', courseCode: 'BUS 410', title: 'Business Intelligence Strategy Exam', date: '2026-08-26', time: '11:30 AM', location: 'Biz Building 202', prepProgressPct: 70, targetScore: 90 }
    ],
    projects: [
      { id: 'p3', title: 'Student Churn & Risk Detection System', courseCode: 'STAT 350', deadline: '2026-09-05', status: 'In Progress', leadStudent: 'Marcus Vance', progressPct: 80 }
    ]
  },
  {
    id: 's103',
    name: 'Aisha Patel',
    email: 'aisha.patel@university.edu',
    major: 'Software Engineering (JavaScript)',
    year: 'Sophomore',
    gpa: 3.65,
    weeklyStudyHours: 18,
    attendancePct: 91,
    extracurricularScore: 88,
    researchScore: 75,
    communityHours: 52,
    courses: [
      { id: 'c8', code: 'CS 210', name: 'Data Structures & JavaScript Algorithms', credits: 4, grade: 'A-', scorePct: 90, instructor: 'Dr. Donald Knuth' },
      { id: 'c9', code: 'CS 312', name: 'Database Systems & Express JavaScript', credits: 4, grade: 'B+', scorePct: 87, instructor: 'Dr. E.F. Codd' }
    ],
    assignments: [
      { id: 'a6', courseCode: 'CS 210', title: 'Graph Traversal & Shortest Path Algorithm', dueDate: '2026-08-18', priority: 'High', status: 'Pending', weightPct: 15 }
    ],
    exams: [
      { id: 'e4', courseCode: 'CS 210', title: 'JavaScript Algorithms Midterm Evaluation', date: '2026-08-24', time: '09:00 AM', location: 'Tech Auditorium', prepProgressPct: 65, targetScore: 88 }
    ],
    projects: [
      { id: 'p4', title: 'Collaborative Project Planner with Deadlines', courseCode: 'CS 312', deadline: '2026-09-12', status: 'In Progress', leadStudent: 'Aisha Patel', progressPct: 50 }
    ]
  },
  {
    id: 's104',
    name: 'Rahul sharma',
    email: 'jordan@university.edu',
    major: 'Information Technology',
    year: 'Junior',
    gpa: 3.12,
    weeklyStudyHours: 12,
    attendancePct: 82,
    extracurricularScore: 68,
    researchScore: 55,
    communityHours: 20,
    courses: [
      { id: 'c10', code: 'IT 220', name: 'Network Infrastructure & Security', credits: 3, grade: 'B', scorePct: 82, instructor: 'Prof. Alice Smith' },
      { id: 'c11', code: 'CS 301', name: 'Data Mining & Machine Learning', credits: 4, grade: 'C+', scorePct: 76, instructor: 'Dr. Alan Turing' }
    ],
    assignments: [
      { id: 'a7', courseCode: 'CS 301', title: 'JavaScript Machine Learning Model', dueDate: '2026-08-16', priority: 'High', status: 'Pending', weightPct: 15 }
    ],
    exams: [
      { id: 'e5', courseCode: 'IT 220', title: 'Cybersecurity Principles Practical', date: '2026-08-27', time: '01:00 PM', location: 'Lab 105', prepProgressPct: 40, targetScore: 80 }
    ],
    projects: [
      { id: 'p5', title: 'Campus Wi-Fi Performance Analyzer', courseCode: 'IT 220', deadline: '2026-09-08', status: 'Not Started', leadStudent: 'Jordan Rivera', progressPct: 10 }
    ]
  },
  {
    id: 's105',
    name: 'David',
    email: 'david.kim@university.edu',
    major: 'Electrical Engineering',
    year: 'Senior',
    gpa: 2.72,
    weeklyStudyHours: 9,
    attendancePct: 76,
    extracurricularScore: 50,
    researchScore: 40,
    communityHours: 10,
    courses: [
      { id: 'c12', code: 'EE 310', name: 'Signal Processing & Fourier Analysis', credits: 4, grade: 'C', scorePct: 72, instructor: 'Dr. Joseph Fourier' },
      { id: 'c13', code: 'MATH 240', name: 'Linear Algebra & Optimization', credits: 3, grade: 'C-', scorePct: 68, instructor: 'Dr. Carl Gauss' }
    ],
    assignments: [
      { id: 'a8', courseCode: 'EE 310', title: 'Digital Filter Design Simulation', dueDate: '2026-08-20', priority: 'High', status: 'Pending', weightPct: 20 }
    ],
    exams: [
      { id: 'e6', courseCode: 'EE 310', title: 'Signals & Systems Final Exam', date: '2026-08-29', time: '03:30 PM', location: 'Engineering Annex', prepProgressPct: 30, targetScore: 75 }
    ],
    projects: [
      { id: 'p6', title: 'IoT Sensor Network Capstone', courseCode: 'EE 310', deadline: '2026-09-15', status: 'In Progress', leadStudent: 'David Kim', progressPct: 35 }
    ]
  }
];
