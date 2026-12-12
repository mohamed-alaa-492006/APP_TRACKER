import express from "express";
import { LogIn, Register } from "./Auth.controller.js";
import { validation } from "../../middleware/validation.js";
import { loginSchema, registerSchema } from "./Auth.validation.js";
export const AuthRouter = express.Router();

AuthRouter.post("/register", validation(registerSchema), Register);
AuthRouter.post("/login", validation(loginSchema), LogIn);
