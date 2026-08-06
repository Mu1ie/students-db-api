const express = require("express");
const pool = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { validationResult } = require("express-validator");

exports.register = async (req, res) => {
  const vresult = validationResult(req);
  if (!vresult.isEmpty()) {
    return res.status(400).json({ errors: vresult.array() });
  }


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

  };

exports.login = async (req, res) => {
  const vresult = validationResult(req);
  if (!vresult.isEmpty()) {
    return res.status(400).json({ errors: vresult.array() });
  }


  const { username, password } = req.body;
  try {
    const userResult  = await pool.query(
      "SELECT * FROM users WHERE username = $1",
      [username],
    );
    if (userResult .rows.length === 0) {
      res.status(401).json({ message: "Invalid username or password" });
    } else {
      const passwordFromDB = userResult.rows[0].password;

      //comparing passwords :-
      const results = await bcrypt.compare(password, passwordFromDB);

      if (results) {

        //Generate a token :-
        const token = jwt.sign({ username , id: userResult.rows[0].id }, process.env.SECRET_KEY, {
          expiresIn: "15m",
        });

        res.status(200).json({ message: "Welcome back", token });
      } else {
        res.status(401).json({ message: "Invalid username or password" });
      }
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
