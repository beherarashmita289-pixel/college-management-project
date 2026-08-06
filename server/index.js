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

// Uploads folder verify/create
if (!fs.existsSync('./uploads')) {
fs.mkdirSync('./uploads');
}

// Multer Storage Configuration
const storage = multer.diskStorage({
destination: (req, file, cb) => {
    cb(null, 'uploads/');
},
filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
}
});

const upload = multer({ storage: storage });

// MongoDB Connection
const MONGO_URI = 'mongodb+srv://behera3rashmita_db_user:rashmita2026@cluster0.hu5jqk1.mongodb.net/?appName=Cluster0';

mongoose.connect(MONGO_URI)
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => console.error('MongoDB connection error:', err));

// Mongoose Schema
const admissionSchema = new mongoose.Schema({
name: { type: String, required: true },
email: { type: String, required: true },
phone: { type: String, required: true },
course: { type: String, required: true },
address: { type: String, required: true },
documentPath: { type: String }
}, { timestamps: true });

const Admission = mongoose.model('Admission', admissionSchema);

// Base GET Route (Server Status Check)
app.get('/', (req, res) => {
res.send('Backend Server running successfully on Port 5000!');
});

// Admission Form POST Route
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
    console.log('Data saved to MongoDB:', newAdmission);

    res.status(201).json({
    success: true,
    message: 'Admission Application Submitted Successfully!',
    data: newAdmission
    });
} catch (error) {
    console.error('Error saving admission application:', error);
    res.status(500).json({
    success: false,
    message: 'Server Error while saving application',
    error: error.message
    });
}
});

// Start Server
app.listen(PORT, () => {
console.log(`Server running on http://localhost:${PORT}`);
});