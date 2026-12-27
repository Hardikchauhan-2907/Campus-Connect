import { application } from "express";
import Application from "../models/applications.model.js";
import Intern from "../models/internship.model.js";


export const applyInternship = async (req,res) => {
    try{
        const studentId = req.user.userId;
        const {internshipId} = req.body;
        const internship =await Intern.findById(internshipId);
        if(!internship){
            return res.status(404).json({
                message:"Internship Not Found"
            })
        }
        if(internship.status !== "Open"){
            return res.status(400).json({
                message:"Internship is Closed"
            })
        }
        const existingApplication = await Application.findOne({
            student: studentId,
            internship: internshipId
        })
        if(existingApplication){
            return res.status(409).json({
                message:"You have already applied"
            })
        }
        const application = await Application.create({
            student: studentId,
            internship: internshipId
        })
        return res.status(201).json({
            message:"Application submitted successfully"
        })
    }catch(error){
        return res.status(500).json({
            message:"Internet Server Down"
        })
    }
}

export const getMyApplication = async (req,res) => {
    try{
        const studentId = req.user.userId;
        const myApplication = await Application.find({student: studentId}).populate("internship");   //populate se baki sari information bhi aa jayegi instead of only studentId
        if(!myApplication){
            return res.status(404).json({
                message:"Application Not Found"
            })
        }
        const validApplication = await myApplication.filter(
            (item) => item.internship !== null
        )
        return res.status(200).json({
            message:"Application Fetched Successfully",
            myApplication: validApplication
        })
    }catch(error){
        return res.status(500).json({
            message:"Internet Server Down"
        })
    }
}

export const getAllApplication = async (req,res) => {
    try{
        const applications = await Application.find().populate("student").populate("internship");
        if(applications.length === 0){
            return res.status(404).json({
                message:"No Applications"
            })
        }
        return res.status(200).json({
            message:"All Applications Fetched",
            applications
        })
    }catch(error){
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }
}


export const updateAllApplicationStatus = async (req,res) => {
    try{
        const applicationId = req.params.id;
        const {status} = req.body;
        const allowedStatuses = ["Applied", "Shortlisted", "Rejected", "Accepted"];
        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid Application Status"
            });
        }
        const updatedApplication = await Application.findByIdAndUpdate(
            applicationId,
            { $set: { status } },
            { new: true, runValidators: true }      
        )
        if(!updatedApplication){
            return res.status(404).json({
                message:"Application Not Found"
            })
        }
        return res.status(200).json({
            message:"Updated Successfully",
            updatedApplication
        })
    }catch(error){
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }
} 