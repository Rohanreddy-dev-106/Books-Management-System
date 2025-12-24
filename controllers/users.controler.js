import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
import UserRepo from "../repo/user.repo.js";
import bcrypt from "bcrypt";

export default class UserController {
    userRepo;

    constructor() {
        this.userRepo = new UserRepo();
    }

    // Register / Signup
    async registerUser(req, res, next) {
        try {
            const { email, password, name } = req.body;

            // Hash password
            const hashPassword = await bcrypt.hash(password, 12);

            const data = {
                Email: email,
                password: hashPassword,
                Name: name
            };

            const user = await this.userRepo.Signup(data);
            res.status(201).send({ message: "User registered successfully", user });
        } catch (err) {
            console.error("Register Error:", err.message);
            res.status(500).send("Registration failed");
        }
    }

    // Login / Signin
    async loginUser(req, res, next) {
        try {
            const { email, password } = req.body;

            // Find user by email
            const user = await this.userRepo.FindEmail(email);
            if (!user) return res.status(404).send("User not found");

            // Compare hashed password
            const isValid = await bcrypt.compare(password, user.password);
            if (!isValid) return res.status(401).send("Invalid credentials");

            // Create JWT token
            const token = jwt.sign(
                { UserID: user._id, Email: user.Email ,name:user.Name},
                process.env.JWT_TOKEN_KEY,
                { algorithm: "HS256", expiresIn: "6d" }
            );

            // 6 days in milliseconds
            const EXPIRE = 6 * 24 * 60 * 60 * 1000;

            // Store token in cookie
            res.cookie("jwtToken", token, { maxAge: EXPIRE, httpOnly: true });

            res.status(200).send({ message: "Login successful", user });
        } catch (err) {
            console.error("Login Error:", err.message);
            res.status(500).send("Login failed");
        }
    }

    // Logout
    async logoutUser(req, res, next) {
        try {
            res.clearCookie("jwtToken", { httpOnly: true });
            res.status(200).send({ message: "Logout successful" });
        } catch (err) {
            console.error("Logout Error:", err.message);
            res.status(500).send("Logout failed");
        }
    }

    // Reset Password
    async resetPassword(req, res, next) {
        try {
            const { userId, newPassword } = req.body;

            // Hash new password
            const hashedPassword = await bcrypt.hash(newPassword, 12);


           const data= await this.userRepo.Passwordreset(hashedPassword, userId);

            res.status(200).send({ message: "Password updated successfully" ,data:data});
        } catch (err) {
            console.error("Reset Password Error:", err.message);
            res.status(500).send("Password reset failed");
        }
    }
}
