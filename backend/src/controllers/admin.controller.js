import User from "../models/user.model.js";
import Intern from "../models/internship.model.js";
import Application from "../models/applications.model.js";

export const getDashboardStats = async (req,res) => {
    try{
        const totalStudents = await User.countDocuments({role:"student"});
        const totalInternship = await Intern.countDocuments();
        const openInternship = await Intern.countDocuments({status:"Open"});
        const totalApplications = await Application.countDocuments();
        const pendingApplications = await Application.countDocuments({status:"Applied"});

        return res.status(200).json({
            message:"Dashboard Stats Fetched Successfully!",
            totalStudents,
            totalInternship,
            openInternship,
            totalApplications,
            pendingApplications
        })
    } catch(error){
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }
}

export const getAllStudents = async (req,res) => {
    try{
        const students = await User.find({role:"student"}).select("-password");
        return res.status(200).json({
            message:"Fetched Successfully",
            students
        })
    }catch(error){
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }
}

export const getAllApplications = async (req,res) => {
    try{
        const applications = await Application.find().populate("student","-password").populate("internship");
        return res.status(200).json({
            message:"Fetched Successfully",
            applications
        })
    }catch(error){
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }
}


export const getApplicationAnalytics = async (req,res) =>{
    try{
        const statusAnalytics = await Application.aggregate([
        {
            $group: {
                _id: "$status",
                count: { $sum: 1}
            }
        }
    ]);

    const monthAnalytics = await Application.aggregate([
        {
            $group: {
                _id: {
                    year: {$year: "$createdAt"},
                    month: {$month: "$createdAt"}
                },
                count: {$sum: 1}
            }
        }
    ]);

    const internshipAnalytics = await Intern.aggregate([
        {
            $lookup:{
                from: "applications",
                localField: "_id",
                foreignField:"internship",
                as:"applications"
            }
        },
        {
            $addFields:{
                totalApplications:{
                    $size: "$applications"
                }
            }
        },
        {
            $project:{
                title: 1,
                company: 1,
                totalApplications: 1
            }
        }
    ])
    console.log(statusAnalytics);
    return res.status(200).json({
        message:"Analytics Fetched Successfully",
        statusAnalytics,
        monthAnalytics,
        internshipAnalytics
    });
    }catch(error){
        return res.status(500).json({
      message: "Internal Server Error"
    });
    }
}