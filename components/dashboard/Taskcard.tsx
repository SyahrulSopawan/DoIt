type TaskCardProps ={
    title:string
    deadline:string
    category:string
    onClick?:()=>void;
}
export default function TaskCard({
    title,deadline,category,onClick
}:TaskCardProps){
    return(
        <div onClick={onClick} className="cursor-pointer rounded-xl border border-slate-800 p-4 hover:border-violet-500">
        <div className="rounded-lg border border-slate-700 bg-slate-800 p-4">
            <h3 className="text-sm text-medium text-white">{title}</h3>
            <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-red-400">{deadline}</span>
                <span className="rounded bg-slate-700 px-2 py-1 text-xs text-xs text-slate-200">{category}</span>
            </div>
        </div>
        </div>
    )
}