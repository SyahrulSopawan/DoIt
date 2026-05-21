"use client"

import { createTask } from "@/lib/tasks";
import { useState } from "react";

type AddTaskModalProps={
    open:boolean;
    onClose:()=>void;
    onTaskCreate:()=>void
};
export default function AddTaskModal({
    open,onClose,onTaskCreate
}:AddTaskModalProps){
    if(!open) return null;
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [status, setStatus] = useState("todo")
    const [priority, setPriority] = useState("medium")
    const [category, setCategory]=useState("")
    const [deadline, setDeadline] = useState("")
    async function handleSubmit(e:React.FormEvent) {
        e.preventDefault()
        const{error}=await createTask({
            title,
            description,
            status,
            priority,
            category,
            due_date:deadline,
        })
        if(error){
            alert(error.message)
            return
        }
        await onTaskCreate()
        setTitle("")
        setDescription("")
        setStatus("todo")
        setPriority("medium")
        setCategory("")
        setDeadline("")
        onClose()
    }
    return(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={onClose}>
            <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl" onClick={(e)=>e.stopPropagation()}>
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-white"> Create New Tasks</h2>
                    <button onClick={onClose}className="text-slate-400 hover:text-white"> ✕</button>
                </div>
                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Task</label>
                        <input type="text" placeholder="Input Your Task" value={title}onChange={(e)=>setTitle(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-violet-500" required/>
                    </div>
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Description</label>
                        <textarea rows={4} placeholder="Input Descriptions"  value={description} onChange={(e)=>setDescription(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-violet-500"></textarea>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="mb-2 block text-sm text-slate-300"> Status</label>
                        <select value={status} onChange={(e)=>setStatus(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white " >
                            <option value="todo">ToDo</option>
                            <option value="in_progress">In Progress</option>
                            <option value="review">Review</option>
                            <option value="done">Done</option>
                        </select>
                        </div>
                        
                        <div>
                            <label className="mb-2 block text-sm text-slate-300">Priority</label>
                            <select value={priority} onChange={(e)=>setPriority(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white ">
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>
                        <div>
                            <label className="mb-2 block text-sm text-slate-300">Category</label>
                            <select value={category} onChange={(e)=>setCategory(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white ">
                                <option value="design">Design</option>
                                <option value="frontend">Frontend</option>
                                <option value="backend">Backend</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Deadline</label>
                        <input value={deadline} onChange={(e)=>setDeadline(e.target.value)} type="date" placeholder="Input Descriptions" className="w-full rounded-lg border border-slate-700 bg-slate-800 py-3 px-4 font-medium text-white transition hover:border-violet-700"/>
                    </div>
                    <button type="submit" className="w-full rounded-lg bg-violet-600 py-3 font-medium text-white transition hover:bg-violet-700">Add Task</button>
                </form>
            </div>
        </div>
    )
}