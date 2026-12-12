import mongoose, { Schema } from "mongoose";
const STATUSES = [
  "applied",
  "inreview",
  "interview",
  "offer",
  "accepted",
  "rejected",
];

const ApplicationSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User is required"],
    },

    job: {
      type: Schema.Types.ObjectId,
      ref: "Job",
      required: [true, "Job is required"],
    },

    notes: {
      type: String,
      trim: true,
      maxlength: [1000, "Notes must be at most 1000 characters"],
    },
    appliedAt: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: {
        values: STATUSES,
        message: "Status must be one of: " + STATUSES.join(", "),
      },
      default: "applied",
    },
  },
  { timestamps: true },
);

export const Applicationmodel = mongoose.model(
  "Application",
  ApplicationSchema,
);
