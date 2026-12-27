import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import StudentProfile from "../models/studentProfile.model.js";

export const register = async function (req, res) {
  try {
    //getting data from frontend
    const { name, email, password } = req.body;

    //validate input
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    //existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        message: "Email already exists",
      });
    }

    //Hash Password and create user
    const hashedPassword = await bcrypt.hash(password, 12);
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });
    await StudentProfile.create({
    student: newUser._id
});

    return res.status(201).json({
      message: "User Created Successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (error) {
    console.error("Registration Error: ", error);
    return res.status(500).json({
      message: "Internet Server down",
    });
  }
};

export const login = async function (req, res) {
  //get data from frontend
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  //find existing user
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({
      message: "Invalid email or Password",
    });
  }

  //Compare password
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(401).json({
      message: "Invalid email or password",
    });
  }

  const token = jwt.sign(
    {
      userId: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN,
    },
  );
  return res.status(200).json({
    message: "Login successful",
    token,
    user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
    }
});
};

export const getMe = async function (req, res) {
  try{
  const userId = req.user.userId;

  const user = await User.findById(userId);

  if(!user){
    return res.status(404).json({
      message:"User Don't exists"
    });
  };

  return res.status(200).json({
    message:"User Found!",
    user:{
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  })
  } catch(error){
    return res.status(500).json({
      message:"Internal server error"
    })
  }
}