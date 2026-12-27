import { Router } from "express";
import { createInternship, deleteInternshipById, getAllInternship, getInternshipById, updateInternshipById} from "../controllers/internship.controller.js";
import verifyToken from "../middleware/auth.middleware.js";
import allowRoles from "../middleware/role.middleware.js";

const internRouter = Router();

internRouter.post(
    "/",
    verifyToken,
    allowRoles("admin"),
    createInternship
);

internRouter.get(
    "/",
    verifyToken,
    allowRoles("student","admin"),
    getAllInternship
)

internRouter.get(
    "/:id",
    verifyToken,
    allowRoles("student","admin"),
    getInternshipById
)

internRouter.patch(
    "/:id",
    verifyToken,
    allowRoles("admin"),
    updateInternshipById
)

internRouter.delete(
    "/:id",
    verifyToken,
    allowRoles("admin"),
    deleteInternshipById
)

export default internRouter;