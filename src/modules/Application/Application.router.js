import express from "express";
import * as applications from "./Application.controller.js";
import { validation } from "../../middleware/Validation.js";
import { AllowedTo, ProtectedRoutes } from "../auth/Auth.controller.js";
import {
  createApplicationSchema,
  updateApplicationSchema,
} from "./Application.validation.js";

export const ApplicationRouter = express.Router({ mergeParams: true });

ApplicationRouter.route("/")
  .post(
    ProtectedRoutes,
    AllowedTo("user"),
    validation(createApplicationSchema),
    applications.CreateApplication,
  )

  .get(applications.AllApplications);

ApplicationRouter.route("/:id")
  .get(applications.SingleApplication)
  .put(
    ProtectedRoutes,
    AllowedTo("admin", "user"),
    validation(updateApplicationSchema),
    applications.UpdateApplication,
  )
  .delete(
    ProtectedRoutes,
    AllowedTo("admin", "user"),
    applications.DeleteApplication,
  );
