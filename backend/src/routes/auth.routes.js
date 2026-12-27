import { Router } from "express";
import { register, login , getMe} from "../controllers/auth.controller.js";
import verifyToken from "../middleware/auth.middleware.js";
import allowRoles from "../middleware/role.middleware.js";

const authRouter = Router();

authRouter.post("/register",register);
authRouter.post("/login",login);
authRouter.get(
    "/student-dashboard",
    verifyToken,
    allowRoles("student"),
    (req,res)=>{
        res.status(200).json({
            message:"Welcome to Student-dashboard",
            user:req.user
        });
    }
);
authRouter.get("/me",verifyToken,getMe);

export default authRouter;