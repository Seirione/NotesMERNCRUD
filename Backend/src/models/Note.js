//Creation of the model 
import mongoose from "mongoose";

//Create a schema
//Create a model
// Base of that Schema



const noteSchema = new mongoose.Schema({
    title :{
        type:String,
        required:true
    }, 
    content:{
        type:String,
        required: true
    }, 
    name:{
        type:String,
        required: true
    }   
},
{timestamps:true})  //Created and Updated at



const Note = mongoose.model("Note", noteSchema)

export default Note;