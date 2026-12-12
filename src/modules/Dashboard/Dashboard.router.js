// src/modules/Dashboard/Dashboard.router.js
import express from "express";
import { ProtectedRoutes } from "../Auth/Auth.controller.js";
import { DashboardStats } from "./Dashboard.controller.js";
import { AllowedTo } from "../Auth/Auth.controller.js";

export const DashboardRouter = express.Router();

DashboardRouter.get(
  "/stats",
  ProtectedRoutes,
  AllowedTo("user"),
  DashboardStats,
);
