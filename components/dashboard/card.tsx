type StatCardProps={
    title: string
    value: number
    description: string
}
export default function StatCard({
    title,value,description,
}:StatCardProps){
    return(
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">{title}</p>
            <h3 className="mt-2 text-3xl font-bold text-white">{value}</h3>
            <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>
    )
}