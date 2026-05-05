const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const { signToken } = require("../utils/jwt");

exports.registerUser = async ({ name, email, password }) => {
    const exists = await User.findOne({ email });
    if (exists) throw new Error("User already exists");

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        password: hashed,
    });

    const token = signToken({ id: user._id });

    return { user, token };
};

exports.loginUser = async ({ email, password }) => {
    const user = await User.findOne({ email });
    if (!user) throw new Error("Invalid credentials");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error("Invalid credentials");

    const token = signToken({ id: user._id });

    return { user, token };
};