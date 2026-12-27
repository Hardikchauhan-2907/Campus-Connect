import mongoose from "mongoose";

const studentProfileSchema = new mongoose.Schema({
    student:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    phone:{
        type: String,
    },
    college:{
        type:String,
    },
    branch:{
        type: String
    },
    year: {
        type: String,
    },
    skills: {
        type: [String]
    },
    bio:{
        type: String
    },
    resume:{
        type: String,
        default:""
    }
},
{
    timestamps:true
}
)

const StudentProfile = mongoose.model("StudentProfile",studentProfileSchema);

export default StudentProfile;