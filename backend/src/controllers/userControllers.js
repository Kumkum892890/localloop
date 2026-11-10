import user from "../models/userModels.js";
import user from "../models/userModels.js";
import jwt from "jsonwebtoken";


const generateToken = (user) =>{
    return jwt.sign(
        {id : user_id , role : user.role},
        process.env.JWT_SECRET,
        {expiresIn : "7d"}
    );
};

//REGISTER USER
export const registerUser = async (req , res) =>{
    try{
        const{name , email , phone , password, address} = req.body;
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
        const existingUser = await user.findOne({email});
        if(existingUser){
            return res.status(409).json({
                success: false,
                message:"Email registered  already !",
            });
        }
        const user = await user.create({
            name , 
            email,
            phone,
            password,
            address,
            role :"customer",
                });
                const token = generateToken(user);

                res.status(201).json({
                    success:true,
                    message:"user registerd successfully !!",
                    token, 
                    user: {
                        id : user_id,
                        name: user.name,
                        email: user.email,
                        role: user.role,
                    },
                });
    } catch(error){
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
        if(!email ||!password){
            return res.status(400).json({
                success:false,
                message:"Email and passowrd are required information",
            });
        }
        const isMatch = await
        user.comparePassword(password);

        if(!isMatch){
            return res.status(401).json({
                success:false,
                message : "invalid email or password",
            });
        }
        const token = generateToken(user);
        res.status(200).json({
            success:true,
            message: "login successfully !!!",
            token ,
            user:{
                id : user_id,
                name : user.nmae,
                email : user.email,
                role: user.role,
            },
        });

    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"error message",
        })
    }
};