import { Router } from "express";
import verifyToken from "../middleware/auth.middleware.js";
import allowRoles from "../middleware/role.middleware.js";
import { saveInternship, getSavedInternships, removeSavedInternship } from "../controllers/savedInternship.controller.js";

const savedInternshipRouter = Router();

savedInternshipRouter.post(
    "/",
    verifyToken,
    allowRoles("student"),
    saveInternship
);

savedInternshipRouter.get(
    "/",
    verifyToken,
    allowRoles("student"),
    getSavedInternships
);

savedInternshipRouter.delete(
    "/:internshipId",
    verifyToken,
    allowRoles("student"),
    removeSavedInternship
)

export default savedInternshipRouter;