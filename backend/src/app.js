import express from "express";
import cors from "cors";
import morgan from "morgan";
import authRouter from "./routes/auth.routes.js";
import internRouter from "./routes/internship.routes.js";
import applicationRouter from "./routes/applications.routes.js";
import savedInternshipRouter from "./routes/savedInternship.routes.js";
import studentProfileRouter from "./routes/studentProfile.routes.js";
import adminRouter from "./routes/admin.routes.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

app.get("/",(req,res)=>{
    res.send("Welcome to Campus Connect Backend");
});

app.use("/api/auth",authRouter);
app.use("/api/internships",internRouter);
app.use("/api/applications",applicationRouter);
app.use("/api/saved",savedInternshipRouter);
app.use("/api/students/me",studentProfileRouter);
app.use("/api/admin",adminRouter)

export default app;