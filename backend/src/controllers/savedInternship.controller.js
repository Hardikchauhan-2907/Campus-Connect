import SavedInternship from "../models/savedInternship.model.js";
import Intern from "../models/internship.model.js";

// Save Internship
export const saveInternship = async (req, res) => {
    try {
        const studentId = req.user.userId;
        const internshipId = req.body.internshipId;

        // Check whether internship exists
        const internship = await Intern.findById(internshipId);

        if (!internship) {
            return res.status(404).json({
                message: "Internship Not Found"
            });
        }

        // Check whether already saved
        const existingSaved = await SavedInternship.findOne({
            student: studentId,
            internship: internshipId
        });

        if (existingSaved) {
            return res.status(409).json({
                message: "Internship Already Saved"
            });
        }

        // Save internship in database
        const saved = await SavedInternship.create({
            student: studentId,
            internship: internshipId
        });

        return res.status(201).json({
            message: "Internship Saved Successfully",
            saved
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

export const getSavedInternships = async (req,res) => {
    try{
        const studentId = req.user.userId;
        const savedinternship = await SavedInternship.find({student: studentId}).populate("internship");
        const validSavedInternships = savedinternship.filter(
  (item) => item.internship !== null
);
        return res.status(200).json({
            message:"Internship Fetched",
            savedinternship: validSavedInternships
        })
    } catch (error) {
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

export const removeSavedInternship = async (req,res) => {
    try{
        const studentId = req.user.userId;
        const internshipId = req.params.internshipId;
        const deleteInternship = await SavedInternship.findOneAndDelete({student: studentId, internship: internshipId});
        if (!deleteInternship) {
            return res.status(404).json({
                message: "Saved Internship Not Found"
            });
        }
        return res.status(200).json({
            message:"Deleted Successfully",
            deleteInternship
        })
    } catch (error) {
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
}