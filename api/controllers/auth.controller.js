import User from "../models/user.js"
import bcrypt from"bcryptjs"
import { createError } from "../utils/error.js";
import jwt from "jsonwebtoken"


export const register = async (req, res) => { 
  try {
    const { username, email, password, city, phone, country, img } = req.body;

    // 🔴 Check for missing fields
    if (!username || !email || !password || !city || !phone || !country) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // 🔴 Check for existing user
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({
        error: existingUser.email === email 
          ? "Email is already registered" 
          : "Username is already taken",
      });
    }

    // 🔴 Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 🔴 Create new user with all required fields
    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      city,
      phone,
      country,
      img: img || "",  // Default empty if no image provided
    });

    await newUser.save();

    // 🔴 Generate JWT token
    const token = jwt.sign({ id: newUser._id }, process.env.JWT, { expiresIn: "1h" });

    res.status(201).json({ message: "User registered successfully", user: newUser, token });

  } catch (error) {
    console.error("Registration Error:", error);

    if (error.code === 11000) {
      return res.status(400).json({ error: "Username or email already exists" });
    }

    res.status(500).json({ error: "Internal Server Error" });
  }
};


 
export const login = async (req, res, next) => {
  try { 
    const { username, password } = req.body;
    const user = await User.findOne({ username });

    if (!user) return res.status(400).json({ message: "User not found!" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials!" });

    // ✅ Generate JWT Token
    const token = jwt.sign(
      { id: user._id, isAdmin: user.isAdmin },
      process.env.JWT, // Make sure JWT_SECRET is correctly set
      { expiresIn: "1h" }
    ); 

    console.log("🔹 Generated Token:", token); // ✅ Debugging

    // ✅ Send token in HTTP-Only Cookie
    res.cookie("access_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // Ensure secure in production
      sameSite: "strict",
    });

    // ✅ Send token in response body too (for debugging)
    res.status(200).json({ success: true, token, user: { username: user.username, isAdmin: user.isAdmin } });

  } catch (err) {
    console.error("❌ Login Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
 