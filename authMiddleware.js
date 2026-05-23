const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {

    try {

        const authHeader = req.headers.authorization;

        if (!authHeader) {

            return res.status(401).json({
                message: "No Token"
            });

        }

        const token = authHeader.split(" ")[1];

        const verified = jwt.verify(
            token,
            "secretkey"
        );

        req.user = verified;

        next();

    } catch (error) {

        return res.status(401).json({
            message: "Invalid Token"
        });

    }

};