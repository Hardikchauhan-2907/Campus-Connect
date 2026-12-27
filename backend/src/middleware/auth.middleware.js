import jwt from "jsonwebtoken";

const verifyToken = (req,res,next) =>{
    try{
        //Get the token from request header
        const authHeader = req.headers.authorization;

        console.log("AUTH HEADER:", req.headers.authorization);

        //check whether token exists
        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).json({
                message: "Access denied, No token provided."
            });
        }

        //Extract actual token
        const token = authHeader.split(" ")[1];

        //verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        //store the decoded user information in request
        req.user = decoded;

        //move to next middleware or route
        next();
    }catch(error){
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    };
};

export default verifyToken;