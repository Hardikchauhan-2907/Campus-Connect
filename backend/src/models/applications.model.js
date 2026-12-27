import mongoose, { mongo } from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    internship: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Intern",
      required: true,
    },

    status: {
      type: String,
      enum: ["Applied", "Shortlisted", "Rejected", "Accepted"],
      default: "Applied",
    },
  },
  { timestamps: true },
);
applicationSchema.index({
  student: 1,
  internship: 1,
  unique: true,
});

const Application = mongoose.model("Application", applicationSchema);

export default Application;
