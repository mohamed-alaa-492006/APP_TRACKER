import Joi from "joi";

const STATUSES = [
  "applied",
  "inreview",
  "interview",
  "offer",
  "accepted",
  "rejected",
];

const objectId = Joi.string().hex().length(24);

const createApplicationSchema = Joi.object({
  jobId: objectId.required(), // من الـ URL
  appliedAt: Joi.date().max("now"),
  notes: Joi.string().trim().max(1000).allow("", null),
  status: Joi.string().valid(...STATUSES),
});

const updateApplicationSchema = Joi.object({
  jobId: objectId, // جاي من الـ URL لو الـ route تحت /jobs/:jobId/applications
  id: objectId.required(), // جاي من الـ URL
  appliedAt: Joi.date().max("now"),
  notes: Joi.string().trim().max(1000).allow("", null),
  status: Joi.string().valid(...STATUSES),
}).min(2); // id + حقل واحد على الأقل

export { createApplicationSchema, updateApplicationSchema };
