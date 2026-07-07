const express = require("express");
const router = express.Router();
const pool = require("../db");
const bcrypt = require("bcrypt");

router.get("/students", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM students");
    res.status(200).json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

router.get("/students/:id", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM students WHERE id = $1", [
      req.params.id,
    ]);
    if (result.rows.length === 0) {
      res.status(404).json({ message: "Student Not Found" });
    } else {
      res.status(200).json(result.rows[0]);
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

router.post("/students", async (req, res) => {
  const { first_name, last_name, email, age } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO students (first_name , last_name , email , age) VALUES ($1 , $2 , $3 , $4) RETURNING *",
      [first_name, last_name, email, age],
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

router.put("/students/:id", async (req, res) => {
  const { first_name, last_name, email, age } = req.body;
  try {
    const result = await pool.query(
      "UPDATE students SET first_name=$1, last_name=$2, email=$3, age=$4 WHERE id=$5 RETURNING *",
      [first_name, last_name, email, age, req.params.id],
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

router.delete("/students/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM students WHERE id = $1 RETURNING *",
      [req.params.id],
    );
    if (result.rows.length === 0) {
      res.status(404).json({ message: "Student Not Found" });
    } else {
      res.status(200).json({ message: "Student Deleted successfully" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

router.post("/register", async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      "INSERT INTO users (username , email , password) VALUES ($1 , $2 , $3) RETURNING *",
      [username, email, hashedPassword],
    );
    const { password: _password, ...restUser } = result.rows[0];
    res.status(201).json(restUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const usernameFromDB = await pool.query(
      "SELECT * FROM users WHERE username = $1",
      [username],
    );
    if (usernameFromDB.rows.length === 0) {
      res.status(401).json({ message: "Invalid username or password" });
    } else {
        const passwordFromDB = usernameFromDB.rows[0].password;
        const results = await bcrypt.compare(password, passwordFromDB);
        if (results) {
          res.status(200).json({ message: "Welcome back" });
        } else {
          res.status(401).json({ message: "Invalid username or password" });
        }
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
