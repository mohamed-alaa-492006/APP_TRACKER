import Joi from "joi";

const objectId = Joi.string().hex().length(24);

const createJobSchema = Joi.object({
  companyId: objectId.required(),
  title: Joi.string().trim().min(2).max(100).required(),
  description: Joi.string().trim().max(2000).allow("", null),
  salary: Joi.number().min(0),
});

const updateJobSchema = createJobSchema
  .fork("title", (f) => f.optional())
  .keys({ id: objectId.required() })
  .min(3); // companyId + id + حقل واحد على الأقل

export { createJobSchema, updateJobSchema };
