import User from "../models/userModels.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import user from "../models/userModels.js";


const generateToken = (user) =>{
    return jwt.sign(
        {id : user._id , role : user.role},
        process.env.JWT_SECRET,
        {expiresIn : "7d"}
    );
};

//REGISTER USER
export const registerUser = async (req , res) =>{
    try{
        const{name , email , phone , password, address,role} = req.body;
        if(!name || !email ||!phone ||!password){
            return res.status(400).json({
                success: false,
                message : "please fill all the required details",
            });
        }
        if(password.length <6){
            return res.status(400).json({
                success:false,
                message :"password must be at least 6 characters !",
            });
        }
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(409).json({
                success: false,
                message:"Email registered  already !",
            });
        }
        const user = await User.create({
            name , 
            email,
            phone,
            password,
            address,
            role : role ||"customer",
                });
                const token = generateToken(user);

                res.status(201).json({
                    success:true,
                    message:"user registerd successfully !!",
                    token, 
                    user: {
                        id : user._id,
                        name: user.name,
                        email: user.email,
                        role: user.role,
                    },
                });
    } catch(error){
        console.log("REGISTER ERROR:", error);
        res.status(500).json({
            success:false,
            message:"error message",
        });
    }
}

//LOIN USER
export const loginUser = async(req, res) =>{
    try{
        const{email , password}  = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({
                success:false,
                message:"Email and passowrd are required information",
            });
        }
        const isMatch = await bcrypt.compare(password , user.password);

        if(!isMatch){
            return res.status(401).json({
                success:false,
                message : "invalid email or password",
            });
        }
        const token = generateToken(user._id);
        res.status(200).json({
            success:true,
            message: "login successfully !!!",
            token ,
            user:{
                id : user._id,
                name : user.name,
                email : user.email,
                role: user.role,
            },
        });

    }
    catch(error){
        console.log("LOGIN ERROR",error)
        res.status(500).json({
            success:false,
            message:"error.message",
        })
    }
};

export const getMyProfile = async(req , res) =>{
    try{
        const user = await
        User.findById(req.user.id).select("-password");
        if(!user){
            return res.status(404).json({
                success:false,
                message :"user not found"
            });
        }
        res.status(200).json({
            success:true,
            message :"profile fetch sucessfully",
        });
    }
    catch(error){
        console.error("profile Error:", error);
        res.status(500).json({
            success :false,
            message :"error.message"
        });
    }
};
export const getUserProfile = async(req, res) =>{
    try{
        const user = await user.findById(req.user.id).select("-password");
        if(!user){
            return res.status(404).json({
                success:false, 
                message:"user not found"
            });
        }
        res.status(200).json({
            success: true,
            message:"user"
        });
    }
    catch(error){
        res.status(500).json({
            success:false,
            message : error.message
        });
    }
};