"use client";
import React, { useState } from "react";

const Page = () => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const[mainTask,setMainTask]=useState([])
  const submitHandler=(e)=>{
      e.preventDefault()
      setMainTask([...mainTask,{title,desc}])
      setTitle("")
      setDesc("")
      console.log(mainTask);
 }
let rendertask=<h2>No Task Available</h2>
rendertask=mainTask.map((t,i)=>{
  if(mainTask.length>0){
    return(
    <li><div className="flex justify-between mb-5">
      <h5 className="text-xl font-semibold">{t.title}</h5>
      <h5 className="text-xl font-semibold">{t.desc}</h5>
    </div></li>
  )
  }
})
  return (
    <>
      <h1 className="bg-black text-white p-5 text-2xl font-bold text-center">
        Todo List
      </h1>

      <form onSubmit={submitHandler}>
        <input
          type="text"
          className="text-2xl border-zinc-900 border-4 m-5 px-4 py-2"
          placeholder="Enter Task here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          className="text-2xl border-zinc-900 border-4 m-5 px-4 py-2"
          placeholder="Enter Description here"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />

        <button className="bg-black text-white px-4 py-2 text-2xl rounded m-5">
          Add Task
        </button>
      </form>
      <hr/>
      <div className="p-8 bg-slate-200">
        <ul>
          {rendertask}
        </ul>
      </div>
    </>
  );
};

export default Page;