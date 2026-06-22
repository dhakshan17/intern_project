const db = require("../config/db");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

exports.register = async (req, res) => {

    const {
        name,
        email,
        password,
        age,
        role
    } = req.body;

    const checkUser =
        "SELECT * FROM users WHERE email=?";

    db.query(
        checkUser,
        [email],
        async (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            if (result.length > 0) {

                return res.status(400).json({
                    message: "Email Already Exists"
                });

            }

            const hashedPassword =
                await bcrypt.hash(password, 10);

            const insertQuery =
                `INSERT INTO users
                (name,email,password,age,role)
                VALUES(?,?,?,?,?)`;

            db.query(
                insertQuery,
                [
                    name,
                    email,
                    hashedPassword,
                    age,
                    role
                ],
                (err, result) => {

                    if (err) {
                        return res.status(500).json(err);
                    }

                    res.status(201).json({
                        message:
                        "User Registered Successfully"
                    });

                }
            );

        }
    );

};

exports.login = (req, res) => {

    const {
        email,
        password
    } = req.body;

    const sql =
        "SELECT * FROM users WHERE email=?";

    db.query(
        sql,
        [email],
        async (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            if (result.length === 0) {

                return res.status(401).json({
                    message: "Invalid Credentials"
                });

            }

            const user = result[0];

            const isMatch =
                await bcrypt.compare(
                    password,
                    user.password
                );

            if (!isMatch) {

                return res.status(401).json({
                    message: "Invalid Credentials"
                });

            }

            const token = jwt.sign(
                {
                    id: user.id,
                    email: user.email,
                    role: user.role
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: "1h"
                }
            );

            res.status(200).json({
                message: "Login Successful",
                token,
                user
            });

        }
    );

};

exports.dashboard = (req, res) => {

    res.status(200).json({
        message: "Dashboard Access Success",
        user: req.user
    });

};



// Get All Users
exports.getUsers = (req, res) => {

    const sql =
        "SELECT * FROM users";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.status(200).json({
            message: "Users Fetched Successfully",
            users: result
        });

    });

};

// Get All Admins
exports.getAdmins = (req, res) => {

    const sql =
        "SELECT * FROM users WHERE role='admin'";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.status(200).json({
            message: "Admins Fetched Successfully",
            admins: result
        });

    });

};

// Dashboard Counts
exports.getDashboardCount = (req, res) => {

    const sql = `
        SELECT
        COUNT(*) AS totalUsers,
        SUM(CASE WHEN role='admin' THEN 1 ELSE 0 END) AS totalAdmins,
        SUM(CASE WHEN status='active' THEN 1 ELSE 0 END) AS activeUsers,
        SUM(CASE WHEN status='inactive' THEN 1 ELSE 0 END) AS inactiveUsers
        FROM users
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.status(200).json({
            message: "Dashboard Count Fetched",
            data: result[0]
        });

    });

};
