import { applyInternship,getMyApplication,getAllApplication,updateAllApplicationStatus } from "../controllers/application.controller.js";
import {Router} from "express";
import verifyToken from "../middleware/auth.middleware.js";
import allowRoles from "../middleware/role.middleware.js";


const applicationRouter = Router();

applicationRouter.post(
    "/",
    verifyToken,
    allowRoles("student"),
    applyInternship
)

applicationRouter.get(
    "/my",
    verifyToken,
    allowRoles("student"),
    getMyApplication
)

applicationRouter.get(
    "/",
    verifyToken,
    allowRoles("admin"),
    getAllApplication
)

applicationRouter.patch(
    "/:id/status",
    verifyToken,
    allowRoles("admin"),
    updateAllApplicationStatus
)
export default applicationRouter;
