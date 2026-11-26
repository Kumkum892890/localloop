import mongoose from "mongoose";

const shopSchema = new mongoose.Schema(
    {
        shopName:{
            type: String ,
            required: true,
            trim: true
        },

        owner:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required: true
        },
        cateory:{
            type:String,
            enum:["grocery" , "pharmacy" , "dairy products" , "stationary" , "others"],
            required: true
        },
        description:{
            type:String,
            required: true
        },
        address:{
            type:String,
            required: true
        },
        locality:{
            type:String,
            required: true
        },
        phone:{
            type:String,
            required: true
        },
        isOpen:{
            type:String,
            required: true
        }
        },
        {timestamps : true}
    
);
const shop = mongoose.model("shop",shopSchema);
export default shop;