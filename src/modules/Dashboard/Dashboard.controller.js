// src/modules/Dashboard/Dashboard.controller.js
import { catchError } from "../../middleware/CatchError.js";
import { CompanyModel } from "../../../database/models/Company.model.js";
import { JobModel } from "../../../database/models/Job.model.js";
import { Applicationmodel } from "../../../database/models/Application.model.js";

const DashboardStats = catchError(async (req, res) => {
  const filter = { user: req.user._id };

  const companies = await CompanyModel.countDocuments(filter);
  const jobs = await JobModel.countDocuments(filter);
  const applications = await Applicationmodel.countDocuments(filter);
  const interview = await Applicationmodel.countDocuments({
    ...filter,
    status: "interview",
  });
  const accepted = await Applicationmodel.countDocuments({
    ...filter,
    status: "accepted",
  });
  const rejected = await Applicationmodel.countDocuments({
    ...filter,
    status: "rejected",
  });

  res.json({
    message: "success",
    result: { companies, jobs, applications, interview, accepted, rejected },
  });
});

export { DashboardStats };
