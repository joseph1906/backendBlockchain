const express = require('express');
const app = express();
app.use(express.json());

app.post('/signup', (req, res) => {
    const { username, password } = req.body;
});

const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: 'root',
    database: 'Blockchain'
});

app.post('/signup', (req, res) => {
    const { username, password } = req.body;

    const query = 'INSERT INTO Blockchain (username, password) VALUES (?,?)';
    connection.query(query, [username, password], (err, results) =>{
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ message: 'Internal server error'});
            res.status(201).json({ message: 'User created', userId: results.insertId});
        }
    })
})