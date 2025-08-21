import express from "express"
import { deleteAllNotes, getAllNotes, postAllNotes, getNoteByID, updateAllNotes, } from "../controllers/notescontrolllers.js";


const router = express.Router();


router.get("/", getAllNotes);
router.get("/:id", getNoteByID);
router.post("/",postAllNotes);
router.put("/:id", updateAllNotes);
router.delete("/:id", deleteAllNotes);












// app.get("/api/notes", (request , response)=>{
//     response.status(200).send("You got 20 notes");
// })



// app.post("/api/notes/post"), (request, response) =>{
//     response.status(201).json({message:"Post Created Succesfully"});
// }



// app.put("/api/notes/:id"), (request, response) =>{
//     response.status(200).json({message:"Post Updated Succesfully"});
// }


// app.delete("/api/notes/:id"), (request, response) =>{
//     response.status(200).json({message:"Post Deleted Succesfully"});
// }



// app.post("/api/notes/post"), (request, response) =>{
//     response.status(201).json({message:"Post Created Succesfully"});
// }

export default router