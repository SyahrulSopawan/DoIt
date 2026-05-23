"use client"

import { deleteTask, updateTask } from "@/lib/tasks";
import { useEffect, useState } from "react";

type Props={
    open:boolean;
    onClose:()=>void;
    task:any;
    onSuccess:()=>void;
}
export default function EditTaskModal(
   { open,onClose,task,onSuccess
}:Props){
    const [title,setTitle]=useState("");
    const [description,setDescription]=useState("");
    const [status,setStatus]=useState("");
    const [priority,setPriority] =useState("");
    const [category,setCategory]= useState("");
    const [deadline,setDeadline]=useState("");

    useEffect(()=>{
        if(task){
            setTitle(task.title||"")
            setDescription(task.description||"")
            setStatus(task.status||"todo")
            setPriority(task.priority||"low")
            setCategory(task.category||"")
            setDeadline(task.due_date||"")
        }
    },[task])
    if(!open||!task)return null;
    async function handleSave(e:React.FormEvent) {
        e.preventDefault()

        const{error}=
        await updateTask(
            task.id,{
                title,description,status,priority,category,due_date:deadline
            });
    if(error){
        alert(error.message)
        return;
    }
    onSuccess();
    onClose()
    }
    async function handleDelete() {
        const confirmDelete=confirm(
            "Hapus Task Ini?"
        )
        if(!confirmDelete) return;
        const{error}=
        await deleteTask(task.id);

        if(error){
            alert(error.message)
            return;
        }
        onSuccess();
        onClose();
    }
    return(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-6" onClick={(e)=>e.stopPropagation()}>
                <h2 className="mb-4 text-xl font-bold text-white">Edit Task</h2>
                <form onSubmit={handleSave} className="space-y-4">
                    <input type="text" value={title} className="w-full rounded-lg bg-slate-800 p-3 text-white" onChange={(e)=>setTitle(e.target.value)}/>
                    <textarea value={description} className="w-full rounded-lg bg-slate-800 p-3 text-white" onChange={(e)=>setDescription(e.target.value)}></textarea>
                    <select value={status} onChange={(e)=>setStatus(e.target.value)} className="w-full rounded-lg bg-slate-800 p-3 text-white">
                        <option value="todo">ToDo</option>
                        <option value="in_progress">In Progress</option>
                        <option value="review">Review</option>
                        <option value="done">Done</option>
                    </select>
                    <select value={priority} onChange={(e)=>setPriority(e.target.value)} className="w-full rounded-lg bg-slate-800 p-3 text-white">
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                    <select value={category} onChange={(e)=>setCategory(e.target.value)} className="w-full rounded-lg bg-slate-800 p-3 text-white">
                        <option value="design">design</option>
                        <option value="frontend">Frontend</option>
                        <option value="backend">Backend</option>
                    </select>
                    <input type="date" value={deadline} onChange={(e)=>setDeadline(e.target.value)} className="w-full rounded-lg bg-slate-800 p-3 text-white" />
                    <div className="flex gap-3">
                        <button type="submit" className="flex-1 rounded-lg bg-violet-600 py-3 text-white hover:bg-violet-700">Edit</button>
                        <button onClick={handleDelete} className="rounded-lg bg-red-600 px-4 text-white">Delete</button>
                    </div>
                </form>
            </div>
        </div>
    )
}