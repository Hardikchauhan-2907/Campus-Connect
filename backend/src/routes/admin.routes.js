import { getDashboardStats, getAllStudents, getAllApplications, getApplicationAnalytics } from "../controllers/admin.controller.js";
import { Router } from "express";
import verifyToken from "../middleware/auth.middleware.js";
import allowRoles from "../middleware/role.middleware.js";

const adminRouter = Router();

adminRouter.get(
    "/dashboard",
    verifyToken,
    allowRoles("admin"),
    getDashboardStats
)

adminRouter.get(
    "/students",
    verifyToken,
    allowRoles("admin"),
    getAllStudents
)

adminRouter.get(
    "/applications",
    verifyToken,
    allowRoles("admin"),
    getAllApplications
)

    adminRouter.get(
        "/analytics",
        verifyToken,
        allowRoles("admin"),
        getApplicationAnalytics
    )
export default adminRouter;