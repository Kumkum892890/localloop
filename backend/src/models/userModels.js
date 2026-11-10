import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
    {
    name:{
        type : String,
        required : true,
        trim : true
    },
    email :{
       type : String,
        required : true,
        trim : true,
        unique : true,
        lowercase: true 
    },
    phone:{
        type : String,
        required : true
    },
    password :{
        type : String,
        required : true,
        unique : true
    },
    role :{
     type : String,
        required : true,
       enum : ["customer" ,"shopkeeper", "deliveryPartner", "admin"],
       default: " customer", 
    },
    address :{
        type : String,
        required : true,
         default:" "
    },
},
    {timestamps : true}

);


userSchema.pre("save", async function () {
    if(!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password , 10);
})
 //comparison of the password during login
 userSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword , this.password)
 };
  const user = mongoose.model("user" , userSchema);
  export default user;