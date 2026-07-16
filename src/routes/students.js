const express = require("express");
const router = express.Router();
const pool = require("../db");
const studentsController = require("../controllers/studentController");
const auth = require("../middleware/auth");

router.get(
  "/students",
  auth.authenticateToken,
  studentsController.getAllStudents,
);

router.get(
  "/students/:id",
  auth.authenticateToken,
  studentsController.getStudentsById,
);

router.post(
  "/students",
  auth.authenticateToken,
  studentsController.createStudent,
);

router.put(
  "/students/:id",
  auth.authenticateToken,
  studentsController.updateStudent,
);

router.delete(
  "/students/:id",
  auth.authenticateToken,
  studentsController.deleteStudent,
);

module.exports = router;
