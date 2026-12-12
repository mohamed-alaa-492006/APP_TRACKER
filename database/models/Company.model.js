import mongoose from "mongoose";
const CompanySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      minlength: [3, "Name must be at least 2 characters"],
      maxlength: [100, "Name must be at most 100 characters"],
    },
    website: {
      type: String,
      trim: true,
      match: [
        /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/,
        "Please provide a valid website URL",
      ],
    },
    location: {
      type: String,
      trim: true,
      maxlength: [150, "Location must be at most 150 characters"],
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

export const CompanyModel = mongoose.model("Company", CompanySchema);
