    const express = require("express");
    const jwt = require("jsonwebtoken");
    const bcrypt = require("bcryptjs");
    const User = require("../models/user");

    const router = express.Router();

    /* ================= SIGNUP ================= */
    router.post("/signup", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
        return res.status(409).json({ message: "User already exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        await User.create({
        name,
        email,
        password: hashedPassword,
        });

        res.status(201).json({ message: "User registered successfully" });

    }  catch (error) {
  console.error("Signup error:", error);
  res.status(500).json({
    message: "Signup failed",
    error: error.message
  });
}
    });

    /* ================= LOGIN ================= */
    router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
        );

        res.json({
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
        },
        });

    } catch (error) {
        console.log("Login error",error.message); 
        res.status(500).json({ message: "Login failed" });
    }
    });

    module.exports = router;
