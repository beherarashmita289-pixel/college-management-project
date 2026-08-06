const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 5000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Ensure Uploads Directory Exists
if (!fs.existsSync('./uploads')) {
  fs.mkdirSync('./uploads');
}

// Multer Storage Setup for File Uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// MongoDB Connection String
const MONGO_URI = 'mongodb+srv://behera3rashmita_db_user:rashmita@2026@cluster0.hu5jqk1.mongodb.net/?appName=Cluster0';
// Note: Replace 'cluster0.abcde.mongodb.net' with your exact Cluster URI from MongoDB Atlas

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected successfully!'))
  .catch((err) => console.error('MongoDB connection error:', err));

// ==================== SCHEMAS ====================

// 1. Admission Schema
const admissionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  course: { type: String, required: true },
  address: { type: String, required: true },
  documentPath: { type: String }
}, { timestamps: true });

const Admission = mongoose.model('Admission', admissionSchema);

// 2. Course Schema
const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  duration: { type: String, required: true },
  fees: { type: String, required: true }
}, { timestamps: true });

const Course = mongoose.model('Course', courseSchema);

// ==================== ROUTES ====================

// Root Health Check Route
app.get('/', (req, res) => {
  res.send('Backend Server is running successfully on Port 5000!');
});

// ---------- ADMISSION & DASHBOARD ROUTES ----------

// GET: Fetch All Admissions (For Dashboard)
app.get('/api/admission', async (req, res) => {
  try {
    const admissions = await Admission.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: admissions
    });
  } catch (error) {
    console.error('Error fetching admissions:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch admissions',
      error: error.message
    });
  }
});

// POST: Submit New Admission Form
app.post('/api/admission', upload.single('document'), async (req, res) => {
  try {
    const { name, email, phone, course, address } = req.body;

    const newAdmission = new Admission({
      name,
      email,
      phone,
      course,
      address,
      documentPath: req.file ? req.file.path : ''
    });

    await newAdmission.save();
    console.log('New Admission Saved:', newAdmission);

    res.status(201).json({
      success: true,
      message: 'Admission application submitted successfully!',
      data: newAdmission
    });
  } catch (error) {
    console.error('Error saving admission:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while saving admission',
      error: error.message
    });
  }
});

// ---------- COURSES ROUTES ----------

// GET: Fetch All Courses
app.get('/api/courses', async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: courses
    });
  } catch (error) {
    console.error('Error fetching courses:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch courses',
      error: error.message
    });
  }
});

// POST: Add New Course
app.post('/api/courses', async (req, res) => {
  try {
    const { title, description, duration, fees } = req.body;

    const newCourse = new Course({
      title,
      description,
      duration,
      fees
    });

    await newCourse.save();
    console.log('New Course Added:', newCourse);

    res.status(201).json({
      success: true,
      message: 'Course added successfully!',
      data: newCourse
    });
  } catch (error) {
    console.error('Error adding course:', error);
    res.status(500).json({
    success: false,
    message: 'Failed to add course',
    error: error.message
    });
}
});

// Start Server
app.listen(PORT, () => {
console.log(`Server running on http://localhost:${PORT}`);
});