const authService = require("../services/auth.service");

exports.registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    const user = await authService.registerUser({ name, email, password });
    res.success(user, "User registered successfully");
};

exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await authService.loginUser({ email, password });
        res.success(user, "User logged in successfully");
    } catch (error) {
        res.error(error.message);
    }
};