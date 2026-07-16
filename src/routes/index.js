const express = require("express");
const router = express.Router();

const loginRouter = require("./login");
const studentRouter = require("./students");


router.use(loginRouter);
router.use(studentRouter);


module.exports = router;
