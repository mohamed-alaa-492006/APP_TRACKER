import Joi from "joi";

const createCompanySchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  website: Joi.string()
    .trim()
    .uri({ scheme: ["http", "https"] })
    .allow("", null),
  location: Joi.string().trim().max(150).allow("", null),
});

// في التعديل كل الحقول اختيارية، بس لازم حقل واحد على الأقل
const updateCompanySchema = createCompanySchema
  .fork(["name"], (field) => field.optional())
  .keys({ id: Joi.string().hex().length(24).required() })
  .min(2);

export { createCompanySchema, updateCompanySchema };
