
const Student = require("../models/Student");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerStudent = async (req, res) => {
    try {
        const { name, email, password, college } = req.body;

        // Check whether all fields are provided
        if (!name || !email || !password || !college) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        // Check whether student already exists
        const existingStudent = await Student.findOne({ email });

        if (existingStudent) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new student
        const student = await Student.create({
            name,
            email,
            password: hashedPassword,
            college
        });

        res.status(201).json({
            message: "Registration successful",
            student: {
                id: student._id,
                name: student.name,
                email: student.email,
                college: student.college
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

const loginStudent = async (req, res) => {
    try {
        // Get email and password from frontend
        const { email, password } = req.body;

        // Check whether fields are empty
        if (!email || !password) {
            return res.status(400).json({
                message: "Please enter email and password"
            });
        }

        // Find student using email
        const student = await Student.findOne({ email });

        // Check whether student exists
        if (!student) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        // Compare entered password with stored hashed password
        const isMatch = await bcrypt.compare(
            password,
            student.password
        );

        // If passwords don't match
        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        // Login successful
        // Generate JWT token
const token = jwt.sign(
    { id: student._id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
);

// Send token and student details
res.status(200).json({
    message: "Login successful",
    token: token,
    student: {
        id: student._id,
        name: student.name,
        email: student.email,
        college: student.college
    }
});

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

module.exports = {
    registerStudent,
    loginStudent
};   
