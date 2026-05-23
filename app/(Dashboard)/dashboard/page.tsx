"use client";
import StatCard from "@/components/dashboard/card";
import KanbanColumns from "@/components/dashboard/KanbanColumn";
import {useState,useEffect} from "react"
import AddTaskModal from "@/components/dashboard/addTaskModal";
import { getTask } from "@/lib/tasks";
import EditTaskModal from "@/components/dashboard/editTaskModal";

export default function DashboardPage(){
    const [openModal,setOpenModal]=useState(false);
    const [tasks,setTasks] =useState<any[]>([]);
    const [SelectedTask,setSelectedTask] = useState<any>(null);
    const [openEditModal,setOpenEditModal] = useState(false);
    useEffect(()=>{
        loadTasks()
    },[])
    async function loadTasks() {
        const data = await getTask()
        setTasks(data ??[])        
    }
    const todoTask = tasks.filter(
            (task)=>task.status ==="todo"
        )
        const progressTask = tasks.filter(
            (task)=>task.status ==="in_progress"
        )
        const reviewTask = tasks.filter(
            (task)=>task.status ==="review"
        )
        const doneTask = tasks.filter(
            (task)=>task.status ==="done"
        )
    return(
        <div>
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Selamat datang</h1>
            <p className="mt-2 text-xl text-slate-300">Here what's happening to your project today.</p>
                </div>   
            <button className="rounded-lg bg-violet-600 px-5 py-3 text-white font-medium hover:bg-violet-700" onClick={()=>setOpenModal(true)}>NewTask +</button>
            </div>
            <AddTaskModal
            open={openModal}
            onClose={()=>setOpenModal(false)}
            onTaskCreate={loadTasks}
            />
            <EditTaskModal
                open={openEditModal}
                task={SelectedTask}
                onClose={()=>setOpenEditModal(false)}
                onSuccess={loadTasks}
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <StatCard 
                title="Total Task"
                value ={tasks.length}
                description="All Tasks"
                />
                <StatCard
                title="In Progress"
                value={progressTask.length}
                description="Curently Tasks"
                />
                <StatCard
                title="Review"
                value={reviewTask.length}
                description="Need Review"
                />
                <StatCard
                title="Complete"
                value={doneTask.length}
                description="Finished Tasks"
                />
                
            </div>
            <div className=" py-7 grid gap-6 lg:grid-cols-4">
                <KanbanColumns
                title="ToDo"
                count={todoTask.length}
                tasks={todoTask}
                onTaskClick={(task)=>{
                    setSelectedTask(task)
                    setOpenEditModal(true)
                }}
                />
                <KanbanColumns
                title="In Progress"
                count={progressTask.length}
                tasks={progressTask}
                onTaskClick={(task)=>{
                    setSelectedTask(task)
                    setOpenEditModal(true)}}
                />
                <KanbanColumns
                title="Review"
                count={reviewTask.length}
                tasks={reviewTask}
                onTaskClick={(task)=>{
                    setSelectedTask(task)
                    setOpenEditModal(true)}}
                />
                <KanbanColumns
                title="Done"
                count={doneTask.length}
                tasks={doneTask}
                onTaskClick={(task)=>{
                    setSelectedTask(task)
                    setOpenEditModal(true)}}
                />
            </div>
        </div>
    )
}