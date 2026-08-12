import express from "express";
import path from "path";
import { execFile } from "child_process";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { connectToMongoDB, getMongoStatus, StudentModel } from "./src/db/mongo.js";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Attempt MongoDB connection asynchronously
connectToMongoDB().catch((err) => {
  console.log("Initial MongoDB connection attempt:", err.message);
});

// API Health & Database Status
app.get("/api/health", async (_req, res) => {
  const dbStatus = getMongoStatus();
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    database: {
      type: "MongoDB Atlas",
      ...dbStatus,
    },
  });
});

// MongoDB Connection Status Route
app.get("/api/db/status", async (_req, res) => {
  const isConnected = await connectToMongoDB();
  const dbStatus = getMongoStatus();
  res.json({
    connected: isConnected,
    ...dbStatus,
    message: dbStatus.configured
      ? isConnected
        ? "Connected to MongoDB Atlas successfully."
        : "Failed to establish connection with MongoDB Atlas. Check your connection string and IP whitelist."
      : "MONGODB_URI environment variable is not configured.",
  });
});

// Get all students from MongoDB Atlas
app.get("/api/db/students", async (_req, res) => {
  try {
    const isConnected = await connectToMongoDB();
    if (!isConnected) {
      return res.status(503).json({
        error: "MongoDB Atlas is not connected",
        dbStatus: getMongoStatus(),
      });
    }

    const students = await StudentModel.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    console.error("Error fetching students from MongoDB Atlas:", err);
    res.status(500).json({ error: "Failed to fetch student records from MongoDB Atlas" });
  }
});

// Create/Add a student to MongoDB Atlas
app.post("/api/db/students", async (req, res) => {
  try {
    const isConnected = await connectToMongoDB();
    if (!isConnected) {
      return res.status(503).json({
        error: "MongoDB Atlas is not connected",
        dbStatus: getMongoStatus(),
      });
    }

    const studentData = req.body;
    const newStudent = new StudentModel(studentData);
    const savedStudent = await newStudent.save();

    res.status(201).json(savedStudent);
  } catch (err) {
    console.error("Error saving student to MongoDB Atlas:", err);
    res.status(500).json({ error: "Failed to save student record to MongoDB Atlas", details: err.message });
  }
});

// Delete a student from MongoDB Atlas
app.delete("/api/db/students/:id", async (req, res) => {
  try {
    const isConnected = await connectToMongoDB();
    if (!isConnected) {
      return res.status(503).json({
        error: "MongoDB Atlas is not connected",
        dbStatus: getMongoStatus(),
      });
    }

    const deleted = await StudentModel.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Student record not found" });
    }

    res.json({ success: true, message: "Student record removed from MongoDB Atlas", id: req.params.id });
  } catch (err) {
    console.error("Error deleting student from MongoDB Atlas:", err);
    res.status(500).json({ error: "Failed to delete student record from MongoDB Atlas" });
  }
});

// Run Python Analytics Engine
app.post("/api/analytics", (req, res) => {
  const { students = [], targetScholarships = 3 } = req.body;

  const payload = JSON.stringify({ students, targetScholarships });

  const pyProcess = execFile(
    "python3",
    ["analytics.py"],
    { maxBuffer: 1024 * 1024 * 5 },
    (error, stdout, stderr) => {
      if (error) {
        console.error("Python analytics error:", stderr || error.message);
        return res.status(500).json({
          error: "Failed to execute Python analytics script",
          details: stderr || error.message,
        });
      }

      try {
        const results = JSON.parse(stdout);
        res.json(results);
      } catch (parseErr) {
        res.status(500).json({
          error: "Failed to parse Python analytics output",
          rawOutput: stdout,
        });
      }
    }
  );

  pyProcess.stdin?.write(payload);
  pyProcess.stdin?.end();
});

// Automated Academic Performance Report Analytics Engine
app.post("/api/ai-report", async (req, res) => {
  try {
    const { studentName = "Student", gpa = 3.5, major = "General Science", courses = [], projects = [], exams = [], scholarshipScore = 85, riskLevel = "Low Risk" } = req.body;

    const courseListStr = courses.length > 0 
      ? courses.map(c => `- **${c.code || c.name || 'Course'}**: Current Grade ${c.grade || 85}%, Target ${c.targetGrade || 90}% (${c.credits || 3} credits)`).join('\n')
      : '- Enrolled in core academic program track.';

    const projectListStr = projects.length > 0
      ? projects.map(p => `- **${p.title}** (${p.courseCode || p.course || 'Project'}): ${p.progressPct || p.progress || 50}% progress, Deadline: ${p.deadline || 'Pending'}`).join('\n')
      : '- Active capstone research milestone ongoing.';

    const examListStr = exams.length > 0
      ? exams.map(e => `- **${e.subject || e.title}**: ${e.date || 'TBD'}, Target Score ${e.targetScore || 90}%, Weight ${e.weight || '25%'}`).join('\n')
      : '- Standard mid-term and final evaluation schedule.';

    const generatedReport = `### Executive Performance Summary & Grade Predictive Trend

Student **${studentName}** is currently enrolled in the **${major}** program with a cumulative GPA of **${Number(gpa).toFixed(2)} / 4.0** and a Scholarship Qualification Index of **${scholarshipScore} / 100**. Current Academic Risk Status: **${riskLevel}**.

Key Academic Standing Metrics:
- **Projected End-of-Term GPA**: ${(Number(gpa) * 1.02).toFixed(2)} (based on current course target trajectories)
- **Scholarship Award Readiness**: ${scholarshipScore >= 80 ? 'High Priority Tier (Eligible for Full Merit Grant)' : 'Standard Priority Tier'}
- **Core Course Performance Summary**:
${courseListStr}

### Exam Preparation & Deadline Optimization Strategy

Upcoming Assessment Evaluation:
${examListStr}

Recommended Action Steps:
- Allocate dedicated study blocks 10-14 days prior to target exam dates.
- Utilize adaptive practice problem sets prioritizing weighted subjects.
- Maintain consistent review intervals to stabilize predictive course scores above 90%.

### Project Milestones & Technical Growth Plan

Active Capstone & Academic Projects:
${projectListStr}

Milestone Growth Trajectory:
- Maintain agile progress updates on primary project deliverables.
- Ensure technical documentation and repository commits are finalized ahead of capstone review deadlines.

### Scholarship Qualification Roadmap & Action Steps

Award Optimization Checklist:
1. Preserve GPA stability above 3.50 to retain top tier merit funding consideration.
2. Complete capstone milestones with high peer review ratings.
3. Submit official institutional scholarship application prior to board evaluation.

### Weekly High-Yield Study Schedule Recommendation

- **Monday - Wednesday**: Core course review & problem set synthesis (12-14 hrs/wk).
- **Thursday - Friday**: Capstone project development & lab milestone execution (8-10 hrs/wk).
- **Weekend**: Mock exam simulations and scholarship essay portfolio refinement (6-8 hrs/wk).`;

    res.json({ report: generatedReport });
  } catch (err) {
    console.error("Report generation error:", err);
    res.status(500).json({
      error: "Failed to generate executive report",
      message: err?.message || "Unknown error occurred",
    });
  }
});

// Export CSV Endpoint
app.post("/api/export-csv", (req, res) => {
  const { data = [], type = "students" } = req.body;

  if (!Array.isArray(data) || data.length === 0) {
    return res.status(400).send("No data available to export");
  }

  // Get keys
  const headers = Object.keys(data[0]);
  let csvRows = [headers.join(",")];

  data.forEach((row) => {
    const values = headers.map((header) => {
      const val = row[header] ?? "";
      const escaped = String(val).replace(/"/g, '""');
      return `"${escaped}"`;
    });
    csvRows.push(values.join(","));
  });

  const csvString = csvRows.join("\n");
  res.setHeader("Content-Type", "text/csv");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="${type}-academic-report-${Date.now()}.csv"`
  );
  res.status(200).send(csvString);
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
  });
}

startServer();
