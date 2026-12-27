import Intern from "../models/internship.model.js";

export const createInternship = async (req, res) => {
    try{
        const {title, company, location, description, stipend, duration, skills, deadline} = req.body;

        if(!title || !company || !location || !description || stipend===undefined || stipend ===null || !duration || !skills || !deadline){
            return res.status(400).json({
                message:"All fiels are requried",
            });
        };
        
        const newInternship = await Intern.create({
            title, 
            company, 
            location, 
            description, 
            stipend, 
            duration, 
            skills, 
            deadline
        })

        return res.status(201).json({
            message:"Internship created Successfully",
            intern: newInternship
        })
    }catch(error){
        console.log("Internship error: ",error)
        return res.status(500).json({
            message:"Internet Server down",
        });
    };
};

export const getAllInternship = async (req,res) => {
    try{
        const internships = await Intern.find();
        return res.status(200).json({
            internships
        })
    }catch(error){
        return res.status(500).json({
            message:"Internet Server Down"
        });
    };
}

export const getInternshipById = async (req,res) => {
    try{
        const id = req.params.id;
        const internship = await Intern.findById(id);
        if(!internship){
            return res.status(404).json({
                message:"Internship Not Found"
            })
        }
        return res.status(200).json({
            internship
        })
    }catch(error){
        return res.status(500).json({
            message:"Internet Server Down"
        })
    }
}

export const updateInternshipById = async (req,res) => {
    try{
        const id = req.params.id;
        const updatedInternship = await Intern.findByIdAndUpdate(
            id,
            req.body,
            {new: true, runValidators: true}
        )
        if(!updatedInternship){
            return res.status(404).json({
                message:"Internship Not Found"
            })
        }
        return res.status(200).json({
            message:"Updated Successfully",
            internship:updatedInternship

        })
    }catch(error){
        return res.status(500).json({
            message:"Internet Server Down"
        })
    }
}

export const deleteInternshipById = async (req,res) => {
    try{
        const id = req.params.id;
        const deletedInternship = await Intern.findByIdAndDelete(id);
        if(!deletedInternship){
            return res.status(404).json({
                message:"Internship Not Found"
            })
        }
        return res.status(200).json({
            message:"Deleted Internship",
            internship: deletedInternship
        })
    }catch(error){
        return res.status(500).json({
            message:"Internet Server Down"
        })
    }
}