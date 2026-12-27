
import mongoose from "mongoose";

const savedInternshipSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        internship: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Intern",
            required: true
        }
    },
    { timestamps: true }
);

savedInternshipSchema.index(
    { student: 1, internship: 1 },
    { unique: true }
);

const SavedInternship = mongoose.model(
    "SavedInternship",
    savedInternshipSchema
);

export default SavedInternship;
