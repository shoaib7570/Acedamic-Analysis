import mongoose from "mongoose";

// Disable command buffering so queries fail fast if disconnected instead of falling back to default localhost
mongoose.set("bufferCommands", false);

let isConnected = false;

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, default: "" },
    major: { type: String, default: "General Science" },
    gpa: { type: Number, default: 3.5 },
    credits: { type: Number, default: 60 },
    attendanceRate: { type: Number, default: 92 },
    riskLevel: { type: String, default: "Low Risk" },
    scholarshipScore: { type: Number, default: 85 },
    courses: [
      {
        code: String,
        name: String,
        credits: Number,
        grade: Number,
        targetGrade: Number,
      },
    ],
    projects: [
      {
        title: String,
        course: String,
        progress: Number,
        deadline: String,
      },
    ],
    exams: [
      {
        subject: String,
        date: String,
        weight: String,
        targetScore: Number,
      },
    ],
    createdAt: { type: Date, default: Date.now },
  },
  { bufferCommands: false }
);

export const StudentModel = mongoose.models.Student || mongoose.model("Student", studentSchema);

export async function connectToMongoDB() {
  if (isConnected && mongoose.connection.readyState === 1) {
    return true;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri || !uri.trim()) {
    isConnected = false;
    return false;
  }

  try {
    await mongoose.connect(uri.trim(), {
      serverSelectionTimeoutMS: 4000,
    });
    isConnected = true;
    console.log("Successfully connected to MongoDB Atlas");
    return true;
  } catch (err) {
    isConnected = false;
    if (uri.includes("127.0.0.1") || uri.includes("localhost")) {
      console.warn(
        "MongoDB Atlas connection warning: MONGODB_URI is pointing to localhost/127.0.0.1, but local MongoDB is not running in this environment. Please provide a remote MongoDB Atlas connection string (e.g. mongodb+srv://...)."
      );
    } else {
      console.error("MongoDB Atlas connection error:", err.message);
    }
    return false;
  }
}

export function getMongoStatus() {
  const uri = process.env.MONGODB_URI;
  const isConfigured = Boolean(uri && uri.trim().length > 0);
  const isConn = isConnected && mongoose.connection.readyState === 1;

  return {
    configured: isConfigured,
    connected: isConn,
    connectionState: mongoose.connection.readyState,
  };
}
