import shop from "../models/shop.Models";
import shop from "../models/shop.Models";
export const createShop = async(req , res) =>{
    try{
        //only shopkeepers can do a registration
if(req.user.role !== "shopkeeper"){
    return res.status(403).json({
        success : false,
        message : "only shokeepers can register shops"
    });
}
const {
    shopName ,
    category ,
    description,
    address ,
    locality,
    phone 
} = req.body;

//validate required fields
if(!shopName ||!category ||!address ||!locality ||!phone){
    return res.status(400).json({
        success: false,
        message:"please fill all required fields",
    });
}
const shop = await shop.create({
    shopName ,
    owner: req.user.id,
    category ,
    description,
    address ,
    locality,
    phone 
});

res.status(201).json({
    sucess: true,
    message:" shop registered successfully!",
    shop
});
    }catch(error){
        res.status(500).json({
            sucess:false,
            message:error.message
        });
    }
};