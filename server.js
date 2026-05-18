const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();


// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));


// PostgreSQL Connection
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'employee_db',
    password: 'your password here',
    port: 5432,
});


// =========================
// GET ALL EMPLOYEES
// =========================
app.get('/employees', async (req, res) => {

    try {

        const result = await pool.query(
            'SELECT * FROM employees ORDER BY id ASC'
        );

        res.json(result.rows);

    } catch (err) {

        console.log(err.message);
    }
});


// =========================
// ADD EMPLOYEE
// =========================
app.post('/employees', async (req, res) => {

    try {

        const {
            name,
            email,
            department,
            salary
        } = req.body;

        const newEmployee = await pool.query(

            `INSERT INTO employees
            (name, email, department, salary)
            VALUES($1, $2, $3, $4)
            RETURNING *`,

            [name, email, department, salary]
        );

        res.json(newEmployee.rows[0]);

    } catch (err) {

        console.log(err.message);
    }
});


// =========================
// UPDATE EMPLOYEE
// =========================
app.put('/employees/:id', async (req, res) => {

    try {

        const { id } = req.params;

        const {
            name,
            email,
            department,
            salary
        } = req.body;

        await pool.query(

            `UPDATE employees
            SET
                name = $1,
                email = $2,
                department = $3,
                salary = $4
            WHERE id = $5`,

            [name, email, department, salary, id]
        );

        res.json('Employee Updated');

    } catch (err) {

        console.log(err.message);
    }
});


// =========================
// DELETE EMPLOYEE
// =========================
app.delete('/employees/:id', async (req, res) => {

    try {

        const { id } = req.params;

        await pool.query(
            'DELETE FROM employees WHERE id = $1',
            [id]
        );

        res.json('Employee Deleted');

    } catch (err) {

        console.log(err.message);
    }
});


// =========================
// START SERVER
// =========================
app.listen(5000, () => {

    console.log('Server running on port 5000');
});