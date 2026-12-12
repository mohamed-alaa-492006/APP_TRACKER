import express from "express";
import * as jobs from "./Job.controller.js";
import { validation } from "../../middleware/Validation.js";
import { AllowedTo, ProtectedRoutes } from "../auth/Auth.controller.js";
import { createJobSchema, updateJobSchema } from "./Job.validation.js";
import { ApplicationRouter } from "../Application/Application.router.js";
export const JobRouter = express.Router({ mergeParams: true });

JobRouter.use("/:jobId/application", ApplicationRouter);

JobRouter.route("/")
  .post(
    ProtectedRoutes,
    AllowedTo("user"),
    validation(createJobSchema),
    jobs.CreateJob,
  )

  .get(jobs.AllJobs);

JobRouter.route("/:id")
  .get(jobs.SingleJob)
  .put(
    ProtectedRoutes,
    AllowedTo("admin", "user"),
    validation(updateJobSchema),
    jobs.UpdateJob,
  )
  .delete(ProtectedRoutes, AllowedTo("admin", "user"), jobs.DeleteJob);
