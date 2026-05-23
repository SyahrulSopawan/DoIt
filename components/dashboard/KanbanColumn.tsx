
import TaskCard from "./Taskcard";

type Task={
    id:string
    title:string
    due_date:string
    category:string
    status:string
}

type KanbanColumnProps={
    title:string
    count:number
    tasks:Task[]
    onTaskClick:(task:Task)=>void;
}

export default function KanbanColumns({
    title,count,tasks,onTaskClick
}:KanbanColumnProps){
    return(
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
            <div className="mb-4 flex items-center justify-between">
                <h2 className="font-semibold text-white">{title}</h2>
                <span className="rounded bg-slate-800 px-2 py-1 text-xs text-slate-300">{count}</span>
            </div>
            <div className="space-y-3">
                {tasks.map((task,index)=>(
                    <TaskCard
                    key={index}
                    title={task.title}
                    deadline={task.due_date}
                    category={task.category}
                    onClick={()=>onTaskClick(task)}  
                    />              
                ))}
            </div>
        </div>
    )
}