const express = require("express");

const router = express.Router();

const { register, login, dashboard } = require("../controller/usercontroller");

const authMiddleware =
require("../middleware/authmiddleware");

router.post("/register", register);

router.post("/login", login);

router.get(
    "/dashboard",
    authMiddleware,
    dashboard
);
// removed user list / admin / roles routes as requested
module.exports = router;