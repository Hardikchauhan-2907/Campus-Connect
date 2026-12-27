import StudentProfile from "../models/studentProfile.model.js";
import cloudinary from "../config/cloudinary.js";

export const getMyDetails = async (req, res) => {
  try {
    const studentId = req.user.userId;
    const details = await StudentProfile.findOne({
      student: studentId,
    }).populate("student","-password");
    if (!details) {
      return res.status(404).json({
        message: "Student Profile Not Found",
      });
    }
    return res.status(200).json({
      message: "Details Fetched Successfully",
      details,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const updateMyDetails = async (req, res) => {
  try {
    const studentId = req.user.userId;
    const updatedetails = await StudentProfile.findOneAndUpdate(
      { student: studentId },
      { $set: req.body },
      { new: true, runValidators: true, upsert: true },
    ).populate("student","-password");
    return res.status(200).json({
      message: "Updated Successfully",
      updatedetails,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const uploadStudentResume = async(req,res) => {
  try{
    const studentId = req.user.userId;
    // check whether file is uplaoded
    if(!req.file){
      return res.status(400).json({
        message:"Please Upload a File"
      })
    }
    //Uplaod File to cloudinary
    const uploadResult = await new Promise((resolve, reject) => {   //upload_stream() callback bsed hai isliye promise us kiya hai
      const stream = cloudinary.uploader.upload_stream(     //cloudinary.uploader.upload_stream => Yeah Cloudinary prr file uplaod krne ka process hai
        {
          folder:"CampusConnect/Resumes",
          resource_type:"raw",
          public_id:`resume-${studentId}.pdf`,
          overwrite:true
        },
        (error,result)=>{
          if(error){
            reject(error)
          } else{
            resolve(result);
          }
        }
      );                             //req.file => uploaded file ki detailss
      stream.end(req.file.buffer);   //req.file.budder => actual file data
                                     // stream.end => yeah actual file cloudinary stream ko bejta hai
    });

    //Save Cloudinary url to Mongodb:
    const updatedProfile = await StudentProfile.findOneAndUpdate(
      {student: studentId},
      {$set: {resume: uploadResult.secure_url}},    //Cloudinary successful upload ke baad URL return karta hai. Hum wahi URL MongoDB ke resume field mein save kar rahe hain.
      {new: true, runValidators: true},
    );

    if(!updatedProfile){
      return res.status(404).json({
        message:"Student Profile Not Found",
      });
    }

    return res.status(200).json({
      message:"Resume Upload Successfully",
      resume: updatedProfile.resume,
    })
  }catch(error){
    console.error("Resume Upload Error: ", error);

    console.log("Cloudinary Error Details:", {
        message: error.message,
        http_code: error.http_code,
        name: error.name,
        error: error.error,
        response: error.response?.data,
        headers: error.response?.headers
    });
    
    return res.status(500).json({
      message:"Resume Uplaod Failed"
    })
  }
}