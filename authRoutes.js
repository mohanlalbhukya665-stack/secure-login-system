const express = require("express");

const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

const authController = require("../controllers/authController");

router.post("/register", authController.register);

router.post("/login", authController.login);
router.get(
    "/dashboard",
    authMiddleware,
    (req, res) => {

        res.json({
            message: "Welcome Secure Dashboard"
        });

});
module.exports = router;