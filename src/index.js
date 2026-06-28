require("dotenv").config({ path: require("path").resolve(__dirname, "../.env") });
const express = require("express");
const app = express();
const port = 3000;
const Routes = require("./routes/students");

const pool = require("./db");

app.use(express.json());

async function testDB() {
    try {
        const result = await pool.query('SELECT NOW()');
        console.log(result.rows[0]);
    } catch (err) {
        console.error(err);
    }
}
testDB();

app.use(Routes);


app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});