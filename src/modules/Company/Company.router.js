import express from "express";
import * as companys from "./Company.controller.js";
import { validation } from "../../middleware/Validation.js";
import { AllowedTo, ProtectedRoutes } from "../auth/Auth.controller.js";
import {
  createCompanySchema,
  updateCompanySchema,
} from "./Company.validation.js";
import { JobRouter } from "../Job/Job.router.js";

export const CompanyRouter = express.Router();

CompanyRouter.use("/:companyId/job", JobRouter);
CompanyRouter.route("/")
  .post(
    ProtectedRoutes,
    AllowedTo("user"),
    validation(createCompanySchema),
    companys.CreateCompany,
  )

  .get(companys.AllCompanys);

CompanyRouter.route("/:id")
  .get(companys.SingleCompany)
  .put(
    ProtectedRoutes,
    AllowedTo("admin", "user"),
    validation(updateCompanySchema),
    companys.UpdateCompany,
  )
  .delete(ProtectedRoutes, AllowedTo("admin", "user"), companys.DeleteCompany);
