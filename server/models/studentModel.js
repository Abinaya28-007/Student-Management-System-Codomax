
import db from "../config/db.js";

// Get all students and search
export const getAllStudents = async (search = "") => {
  const sql = `
    SELECT * FROM students
    WHERE name LIKE ?
       OR email LIKE ?
       OR department LIKE ?
    ORDER BY id DESC
  `;

  const keyword = `%${search}%`;
  const [rows] = await db.execute(sql, [
    keyword,
    keyword,
    keyword
  ]);

  return rows;
};

// Get student by ID
export const getStudentById = async (id) => {
  const [rows] = await db.execute(
    "SELECT * FROM students WHERE id = ?",
    [id]
  );

  return rows[0];
};

// Add student
export const createStudent = async (student) => {
  const {
    name,
    email,
    phone,
    department,
    year,
    gender,
    address
  } = student;

  const [result] = await db.execute(
    `INSERT INTO students
    (name, email, phone, department, year, gender, address)
    VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [name, email, phone, department, year, gender, address]
  );

  return result.insertId;
};

// Update student
export const updateStudent = async (id, student) => {
  const {
    name,
    email,
    phone,
    department,
    year,
    gender,
    address
  } = student;

  const [result] = await db.execute(
    `UPDATE students
    SET name = ?, email = ?, phone = ?,
        department = ?, year = ?, gender = ?, address = ?
    WHERE id = ?`,
    [name, email, phone, department, year, gender, address, id]
  );

  return result.affectedRows;
};

// Delete student
export const deleteStudent = async (id) => {
  const [result] = await db.execute(
    "DELETE FROM students WHERE id = ?",
    [id]
  );

  return result.affectedRows;
};
