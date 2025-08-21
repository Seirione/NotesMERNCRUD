import Notes from "../models/Note.js";


// export const getAllNotes = (request , response)=>{
//     response.status(200).send("You get Fetched");
// }

export async function getAllNotes(_, res) {
  try {
    const notes = await Notes.find().sort({ createdAt: -1 }); // -1 will sort in desc. order (newest first)
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error in getAllNotes controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}





// export function postAllNotes(request , response){
//   response.status(201).json({message:"Post Created Succesfully"});
// }


export async function postAllNotes(request , response){
   try {
      const {title, content, name} = request.body;
      // console.log(title,content, name);

      //Creation
      const newNote = new Notes({title, content, name});
      await newNote.save();


      response.status(201).json({message:"Notes Created Succesffuly"})
    


  } catch (error) {
    console.log('Something went wrong while creating the data: ',error);
    response.status(500).json({message:"Eternal Error"})
  }
}


// export async function getNoteByID(request , response){
//    try {
//       const {title, content, name} = request.body;
//       const findNote = await Notes.findById(request.params.id,{
//            title, content, name 
//       });
    

//      // Log the updated note
//      console.log('The item was fetched sucessfully ', findNote);
//       response.status(201).json({message:"fetched item Sucessfully", findNote})


//   } catch (error) {
//     console.log('Something went wrong while fetching the data: ',error);
//     response.status(500).json({message:"Eternal Error"})
//   }
// }




export async function getNoteByID(req, res) {
  try {
    const note = await Notes.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found!" });
    res.json(note);
  } catch (error) {
    console.error("Error in getNoteById controller", error);
    res.status(500).json({ message: "Internal server error", error });
  }
}




// export function updateAllNotes(request , response){
//  response.status(200).json({message:"Post Updated Succesfully"});
// }


export async function updateAllNotes(request, response) {
   try {
     const { title, content, name } = request.body;

     // Find the ID and update
     const updatedNote = await Notes.findByIdAndUpdate(
       request.params.id,
       { title, content, name },
       { new: true } // This option returns the updated document
     );

     // Log the updated note
     console.log('Updated Note:', updatedNote);

     if (!updatedNote) {
       return response.status(404).json({ message: "Note not found" });
     }

     response.status(200).json({ message: "Note Updated Successfully", note: updatedNote });
      
  } catch (error) {
    console.log('Something went wrong while updating the data: ', error);
    response.status(500).json({ message: "Eternal Error" });
  }
}




// export function deleteAllNotes(request , response){
//  response.status(200).json({message:"Post Deleted Succesfully"});
// }




export async function deleteAllNotes(request, response) {
  try {
    // You don't need to extract title, content, name for deletion
    const deletenote = await Notes.findByIdAndDelete(request.params.id);

    if (!deletenote) {
      return response.status(404).json({ message: "This Note Doesn't Exist" });
    }

    response.status(200).json({ message: "Note Deleted Successfully", note: deletenote });
  } catch (error) {
    console.log('Something went wrong while deleting the data: ', error);
    response.status(500).json({ message: "Eternal Error" });
  }

  
}