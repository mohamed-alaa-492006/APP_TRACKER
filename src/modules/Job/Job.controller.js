import { catchError } from "../../middleware/CatchError.js";
import { AppError } from "../../utils/AppError.js";
import { ApiFature } from "../../utils/ApiFeatures.js";
import { JobModel } from "../../../database/models/Job.model.js";

//CreateJob
const CreateJob = catchError(async (req, res) => {
  const { companyId } = req.params;
  let result = new JobModel({
    ...req.body,
    user: req.user._id,
    company: companyId,
  });
  await result.save();
  res.json({ message: "success_createJob", result });
});

// AllJob
const AllJobs = catchError(async (req, res) => {
  const filter = req.params.companyId ? { company: req.params.companyId } : {};
  let apiFature = new ApiFature(JobModel.find(filter), req.query)
    .paginate()
    .filter()
    .search()
    .sort()
    .fields();
  let result = await apiFature.mongooseQuery;
  res.json({
    message: "success_JobModel",
    PAGE_NUMBER: apiFature.PAGE_NUMBER,
    result,
  });
});

// singleJob
const SingleJob = catchError(async (req, res, next) => {
  const { id } = req.params;
  let result = await JobModel.findById(id);
  if (!result) return next(new AppError("Job NOt Found", 404));
  res.json({ message: "success_singleJob", result });
});

// updateJob
const UpdateJob = catchError(async (req, res, next) => {
  const { id } = req.params;
  let result = await JobModel.findByIdAndUpdate(id, req.body, {
    new: true,
  });
  if (!result) return next(new AppError("Job NOt Found", 404));
  res.json({ message: "success_updateJob", result });
});

// deleteJob
const DeleteJob = catchError(async (req, res, next) => {
  const { id } = req.params;
  let result = await JobModel.findByIdAndDelete(id);
  if (!result) return next(new AppError("Job NOt Found", 404));
  res.json({ message: "success_DeleteJob", result });
});

export { CreateJob, AllJobs, SingleJob, UpdateJob, DeleteJob };
