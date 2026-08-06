const express = require("express");
const router = express.Router();
const loginController = require("../controllers/loginController");
const expvalidator = require("express-validator");

const registerValidators = [
  expvalidator.body("username").notEmpty(),
  expvalidator.body("email").notEmpty().isEmail(),
  expvalidator.body("password").notEmpty().isLength({ min: 8 }),
];

const loginValidators = [
  expvalidator.body("username").notEmpty(),
  expvalidator.body("password").notEmpty()
];


router.post(
  "/register",
  registerValidators,
  loginController.register
  );

router.post(
  "/login" ,
  loginValidators,
  loginController.login
);


module.exports = router;
