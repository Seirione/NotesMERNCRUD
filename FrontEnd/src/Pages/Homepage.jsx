import {useEffect, useState}from 'react'
import NavBar from '../components/NavBar';
import RateLimitUI from '../components/RateLimitUI';
import toast from 'react-hot-toast';
import axios from 'axios';
import api from "../lib/axios"
import NoteCard from '../components/NoteCard';
import NotesNotFound from '../components/NoteNotFound';

function Homepage() {
    const [isratelimited, setRateLimited] = useState(false);
    const [notes , setNotes] = useState([]); //Holds the actual data fetched from the API.
    const [loading , SetLoad] = useState(true); //Indicates whether the data is still being fetched.


    useEffect(()=> {
      const fetchNotes = async () =>{
        try {
            // const res = await fetch("");
            //const data = awaut res.json(); --> this method was called so then design
            //Get the method APi so that it will fetch from the front end
              //  const res = await axios.get("http://localhost:5001/api/notes");
              const res = await api.get("/notes");
               console.log(res.data);
               setNotes(res.data) // we already set the notes
               setRateLimited(false)
        } catch (error) {
          console.log("Error Fetching");
          if(error.response.status === 429){
            setRateLimited(true); // if True the go usestate will be true
          }
          else{
            toast.error("Failed to Load Notes");
          }
        }
        finally {
          SetLoad(false); // States the Whole Process is complete
        }

      };
      fetchNotes();
    }, []);



  return (
    <div className='min-h-screen'>
      <NavBar/>


        
        {isratelimited && <RateLimitUI/>} 
        <div className='max-w-7xl mx-auto p-4 mt-6'>
        {loading && <div className='text-center text-primary py-10'> Loadin Notes ...</div>}


      {notes.length ===0  && !isratelimited&& <NotesNotFound/>}

          {notes.length > 0 && !isratelimited && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} setNotes={setNotes} />
            ))}

            </div>
           
        )}
      </div>
    </div>
  )
}

export default Homepage
