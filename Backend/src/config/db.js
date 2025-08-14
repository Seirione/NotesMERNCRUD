import mongoose from "mongoose"



export const connectDB= async()=>{
    try{
       
        await mongoose.connect(
           process.env.MONGO_URI
        )
        console.log("Mongo Database Connected Succesfully");
    } catch(error){
        console.error("There was an Error, While connecting to the database", error);


        process.exit(1); // exit with failure 
    }
}