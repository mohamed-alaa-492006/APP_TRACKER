import { catchError } from "../../middleware/CatchError.js";
import { AppError } from "../../utils/AppError.js";
import { ApiFature } from "../../utils/ApiFeatures.js";
import { Applicationmodel } from "../../../database/models/Application.model.js";
import { JobModel } from "../../../database/models/Job.model.js";

//CreateApplication
const CreateApplication = catchError(async (req, res) => {
  const { jobId } = req.params;
  const job = await JobModel.findById(jobId);
  if (!job) return res.status(404).json({ message: "Job not found" });

  let result = new Applicationmodel({
    ...req.body,
    user: req.user._id,
    job: jobId,
  });
  await result.save();
  res.json({ message: "success_createApplication", result });
});

// AllApplication
const AllApplications = catchError(async (req, res) => {
  const filter = req.params.jobId ? { job: req.params.jobId } : {};
  let apiFature = new ApiFature(Applicationmodel.find(filter), req.query)
    .paginate()
    .filter()
    .search()
    .sort()
    .fields();
  let result = await apiFature.mongooseQuery;
  res.json({
    message: "success_Applicationmodel",
    PAGE_NUMBER: apiFature.PAGE_NUMBER,
    result,
  });
});

// singleApplication
const SingleApplication = catchError(async (req, res, next) => {
  const { id } = req.params;
  let result = await Applicationmodel.findById(id);
  if (!result) return next(new AppError("Application NOt Found", 404));
  res.json({ message: "success_singleApplication", result });
});

// updateApplication
const UpdateApplication = catchError(async (req, res, next) => {
  const { id } = req.params;
  let result = await Applicationmodel.findByIdAndUpdate(id, req.body, {
    new: true,
  });
  if (!result) return next(new AppError("Application NOt Found", 404));
  res.json({ message: "success_updateApplication", result });
});

// deleteApplication
const DeleteApplication = catchError(async (req, res, next) => {
  const { id } = req.params;
  let result = await Applicationmodel.findByIdAndDelete(id);
  if (!result) return next(new AppError("Application NOt Found", 404));
  res.json({ message: "success_DeleteApplication", result });
});

export {
  CreateApplication,
  AllApplications,
  SingleApplication,
  UpdateApplication,
  DeleteApplication,
};
