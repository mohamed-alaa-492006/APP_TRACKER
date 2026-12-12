import { catchError } from "../../middleware/CatchError.js";
import { AppError } from "../../utils/AppError.js";
import { ApiFature } from "../../utils/ApiFeatures.js";
import { CompanyModel } from "../../../database/models/Company.model.js";

//CreateCompany
const CreateCompany = catchError(async (req, res) => {
  let result = new CompanyModel({ ...req.body, user: req.user._id });
  await result.save();
  res.json({ message: "success_createcompany", result });
});

// AllCompany
const AllCompanys = catchError(async (req, res) => {
  let apiFature = new ApiFature(CompanyModel.find(), req.query)
    .paginate()
    .filter()
    .search()
    .sort()
    .fields();
  let result = await apiFature.mongooseQuery;
  res.json({
    message: "success_CompanyModel",
    PAGE_NUMBER: apiFature.PAGE_NUMBER,
    result,
  });
});

// singleCompany
const SingleCompany = catchError(async (req, res, next) => {
  const { id } = req.params;
  let result = await CompanyModel.findById(id);
  if (!result) return next(new AppError("Company NOt Found", 404));
  res.json({ message: "success_singleCompany", result });
});

// updateCompany
const UpdateCompany = catchError(async (req, res, next) => {
  const { id } = req.params;
  let result = await CompanyModel.findByIdAndUpdate(id, req.body, {
    new: true,
  });
  if (!result) return next(new AppError("Company NOt Found", 404));
  res.json({ message: "success_updateCompany", result });
});

// deleteCompany
const DeleteCompany = catchError(async (req, res, next) => {
  const { id } = req.params;
  let result = await CompanyModel.findByIdAndDelete(id);
  if (!result) return next(new AppError("Company NOt Found", 404));
  res.json({ message: "success_DeleteCompany", result });
});

export {
  CreateCompany,
  AllCompanys,
  SingleCompany,
  UpdateCompany,
  DeleteCompany,
};
