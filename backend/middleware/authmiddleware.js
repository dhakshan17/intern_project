const jwt = require("jsonwebtoken");

const authmiddleware = (req, res, next) => {

    let token = req.headers.authorization || req.headers["x-access-token"];

    if (!token) {
        return res.status(401).json({
            message: "Token Missing"
        });
    }

    if (typeof token === "string" && token.toLowerCase().startsWith("bearer ")) {
        token = token.slice(7).trim();
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid Token"
        });
    }

};

module.exports = authmiddleware;