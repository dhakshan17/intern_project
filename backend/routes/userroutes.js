const express = require("express");

const router = express.Router();

const {
    register,
    login,
    dashboard,
    getUsers,
    getAdmins,
    getDashboardCount
} = require("../controller/userController");

const authmiddleware =
require("../middleware/authmiddleware");

router.post("/register", register);

router.post("/login", login);

router.get(
    "/dashboard",
    authmiddleware,
    dashboard
);

router.get(
    "/users",
    getUsers
);

router.get(
    "/admins",
    getAdmins
);

router.get(
    "/dashboard-count",
    getDashboardCount
);

module.exports = router;