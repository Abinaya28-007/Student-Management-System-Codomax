
import express from "express";
import db from "../config/db.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const [students] = await db.query(
      "SELECT * FROM students ORDER BY id DESC"
    );

    res.status(200).json({
      success: true,
      count: students.length,
      students
    });
  } catch (error) {
    console.error("Fetch Students Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch students"
    });
  }
});

export default router;
