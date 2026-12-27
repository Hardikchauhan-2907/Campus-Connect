import { Router } from "express";
import verifyToken from "../middleware/auth.middleware.js";
import allowRoles from "../middleware/role.middleware.js";
import upload from "../middleware/uploadResume.js";
import { getMyDetails, updateMyDetails, uploadStudentResume } from "../controllers/studentProfile.controller.js";

const studentProfileRouter = Router();

studentProfileRouter.get(
    "/",
    verifyToken,
    allowRoles("student"),
    getMyDetails
)

studentProfileRouter.patch(
    "/",
    verifyToken,
    allowRoles("student"),
    updateMyDetails
)

studentProfileRouter.patch(
    "/resume",
    verifyToken,
    allowRoles("student"),
    upload.single("resume"),
    uploadStudentResume
)
export default studentProfileRouter;