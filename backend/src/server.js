import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import shopRoutes from "./routes/shopRoutes.js";

dotenv.config();
const app = express();

//middleware
app.use(cors());
app.use(express.json());
//user routes
app.use("/api/users", userRoutes);
app.use("/api/shops", shopRoutes);
//test api
app.get("/", (req, res) => {
    res.send("welcome to localloop Backend");
});
app.get("/api/health", (req , res) =>{
    res.json({
        success: true,
        message :"localloop server is running !"
    });
});
//server
const PORT = process.env.PORT||5000;
const startServer = async() => {
await connectDB();

app.listen(PORT ,() => {
    console.log(`localloop server running on port ${PORT}`);
});
};

startServer();