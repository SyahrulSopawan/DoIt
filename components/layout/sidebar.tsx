import { BookCheck, LayoutDashboard, Settings, Users } from "lucide-react";
import Link from "next/link";

export default function Sidebar(){
    return(
        <aside className="w-64 min-h-screen border-r border-slate-800 bg-slate-950">
            <div className="p-6">
                <h1 className="text-2x1 font-bold text-white">DoIt</h1>
                <p className="text-sm text-slate-400">Task Management</p>
            </div>
            <nav className="px-4">
                <ul className="space-y-2">
                    <li>
                        <Link 
                        href="/dashboard"
                        className="flex item-center gap-3 rounded-lg px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white"
                        > <LayoutDashboard size={18} /> Dashboard</Link>
                    </li>
                    <li>
                        <Link href="/task" className="flex item-center gap-3 rounded-lg px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white"><BookCheck size={18}/>Task</Link>
                    </li>
                    <li>
                        <Link href="/team" className="flex item-center gap-3 rounded-lg px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white"> <Users size={18}/>Team</Link>
                    </li>
                    <li>
                        <Link href="/setting" className="flex item-center gap-3 rounded-lg px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white"> <Settings size={18}/> Settings</Link>
                    </li>
                </ul>
            </nav>
        </aside>
    )
}