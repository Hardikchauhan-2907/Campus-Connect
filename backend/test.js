import "dotenv/config";
import cloudinary from "./src/config/cloudinary.js";

try {
    const result = await cloudinary.uploader.upload(
        "./test.PNG",
        {
            resource_type:"image",
            folder:"CampusConnect/Resumes"
        }
    );
    console.log("Upload Successful:", result.secure_url);
} catch (error) {
    console.log("Cloudinary Test Failed:", error);
}