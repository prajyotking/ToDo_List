import React, { useState } from "react";

const App = () => {
   const [title, setTitle] = useState("")
   const [detail, setDetail] = useState("")
   const [task, setTask] = useState([])

   

  const submitHandeler = (e) => {
    const copyTask = [...task]
    copyTask.push({title,detail})
    setTask(copyTask)
    console.log({task});
    
    e.preventDefault();
    setTitle("")
    setDetail("")
  };

  const delbtn = (idx)=>{
    const copyTask = [...task]
    copyTask.splice(idx,1)
    setTask(copyTask)
  }
  return (
 <div>
<h1 className="bg-gradient-to-r from-[#737ACD] via-[#BABFF8] to-[#BABFF8] px-15 py-6 font-bold text-2xl">
  NoteIt
</h1>
     <div className=" lg:h-screen sm:max-h-full lg:flex  p-6">
      
      <div className="leftCont lg:w-1/2 p-6">

        <h1 className="text-2xl font-bold mb-4">Add Note</h1>
        <form onSubmit={submitHandeler} className="gap-6 flex flex-col">
          <input
          onChange={(e)=>{setTitle(e.target.value);
          
          }}
            className="border-2 rounded-xl py-2 px-3"
            type="text"
            placeholder="Title"
            value={title}
          />

          <textarea
          onChange={(e)=>{setDetail(e.target.value)}}
            className="border-2 rounded-xl py-10 px-4"
            name="decription"
            id=""
            placeholder="Details"
            value={detail}
          ></textarea>

          <button
            className="bg-white text-black font-bold rounded"
            type="submit"
          >
            Add Note
          </button>
        </form>
      </div>

      <div className="rightCont lg:w-1/2 p-6">
        <h1 className="text-2xl font-bold mb-4">Your Notes</h1>
       <div className="flex gap-3 flex-wrap h-full overflow-auto">
         {task.map((prop, idx)=>{
          return(
             <div key={idx} className=" w-40 text-black h-55 px-3 py-2 rounded shrink-0 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] bg-cover relative flex flex-col">
              <h1 className="font-bold mt-1.5"> {prop.title}</h1>
              <p>{prop.detail}</p>
               <button
                onClick={()=>{delbtn(idx)}}
                className="absolute bottom-2 bg-red-600 px-4 left-9 rounded text-white">Delete</button>
             </div>
            
          )
         })}
       </div>
      </div>
    </div>
 </div>
  );
};

export default App;
