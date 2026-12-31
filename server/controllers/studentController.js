
import {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
} from "../models/studentModel.js";

export const fetchStudents = async (req, res) => {
  try {
    const students = await getAllStudents(req.query.search || "");
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const fetchStudent = async (req, res) => {
  try {
    const student = await getStudentById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addStudent = async (req, res) => {
  try {
    const { name, email, department, year } = req.body;

    if (!name || !email || !department || !year) {
      return res.status(400).json({
        message: "Please provide all required fields"
      });
    }

    const id = await createStudent(req.body);

    res.status(201).json({
      message: "Student added successfully",
      id
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "Email already exists"
      });
    }

    res.status(500).json({ message: error.message });
  }
};

export const editStudent = async (req, res) => {
  try {
    const { name, email, department, year } = req.body;

    if (!name || !email || !department || !year) {
      return res.status(400).json({
        message: "Please provide all required fields"
      });
    }

    const affectedRows = await updateStudent(
      req.params.id,
      req.body
    );

    if (!affectedRows) {
      return res.status(404).json({
        message: "Student not found or no changes made"
      });
    }

    res.status(200).json({
      message: "Student updated successfully"
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "Email already exists"
      });
    }

    res.status(500).json({ message: error.message });
  }
};

export const removeStudent = async (req, res) => {
  try {
    const affectedRows = await deleteStudent(req.params.id);

    if (!affectedRows) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(200).json({
      message: "Student deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
