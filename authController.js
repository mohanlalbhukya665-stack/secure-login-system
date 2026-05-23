const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {

    const { username, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const query = `
        INSERT INTO users(username, email, password)
        VALUES (?, ?, ?)
    `;

    db.run(query, [username, email, hashedPassword], function(err) {

        if(err) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        res.status(201).json({
            message: "Registration Successful"
        });

    });
};

exports.login = (req, res) => {

    const { email, password } = req.body;

    const query = `SELECT * FROM users WHERE email = ?`;

    db.get(query, [email], async (err, user) => {

        if(!user) {
            return res.status(400).json({
                message: "Invalid Email"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if(!isMatch) {
            return res.status(400).json({
                message: "Invalid Password"
            });
        }

        const token = jwt.sign(
            { id: user.id },
            "secretkey",
            { expiresIn: "1h" }
        );

        res.cookie("token", token, {
            httpOnly: true
        });

        res.json({
            message: "Login Successful",
            token
        });

    });
};