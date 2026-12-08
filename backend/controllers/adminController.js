const bcrypt = require("bcrypt");
const User = require("../models/User");

// =========================================
// GET ALL STUDENTS
// GET /api/admin/students
// =========================================
exports.getStudents = async (req, res) => {
  try {
    const students = await User.find({ role: "student" })
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: students.length,
      students,
    });
  } catch (error) {
    console.error("Get Students Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// =========================================
// CREATE STUDENT
// POST /api/admin/students
// =========================================
exports.createStudent = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existingStudent = await User.findOne({ email });

    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const student = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "student",
    });

    res.status(201).json({
      success: true,
      message: "Student created successfully",
      student: {
        _id: student._id,
        name: student.name,
        email: student.email,
        role: student.role,
      },
    });
  } catch (error) {
    console.error("Create Student Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// =========================================
// UPDATE STUDENT
// PUT /api/admin/students/:id
// =========================================
exports.updateStudent = async (req, res) => {
  try {
    const { name, email } = req.body;

    const student = await User.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    student.name = name || student.name;
    student.email = email || student.email;

    await student.save();

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      student,
    });
  } catch (error) {
    console.error("Update Student Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// =========================================
// DELETE STUDENT
// DELETE /api/admin/students/:id
// =========================================
exports.deleteStudent = async (req, res) => {
  try {
    const student = await User.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    await student.deleteOne();

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
    });
  } catch (error) {
    console.error("Delete Student Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};