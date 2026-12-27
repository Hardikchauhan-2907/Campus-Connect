import mongoose from "mongoose";

const internSchema = new mongoose.Schema({
    title: {
        type:String,
        required: true
    },
    company: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    stipend: {
        type: Number,
        required: true
    },
    duration: {
        type: String,
        required: true
    },
    skills: {
        type: [String],
        required: true
    },
    deadline: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        required: true,
        enum: ["Open","Close"],
        default: "Open"
    }
    },
    {
        timestamps: true
    }
)

const Intern = mongoose.model("Intern", internSchema);

export default Intern;