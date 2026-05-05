const jwt = require("jsonwebtoken");

exports.signToken = (payload) => {
    return jwt.sign(payload, process.env.JWT_SECRET || "SECRATEKEYVALUE", {
        expiresIn: "1d",
    });
};