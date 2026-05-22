import Navbar from "@/components/layout/navbar"
import Sidebar from "@/components/layout/sidebar"
export default function DashboardHome({
    children,
}:{
    children:React.ReactNode
}){
    return(
        <div className="flex min-h-screen bg-slate-950">
            <Sidebar/>
            <div className="flex flex-1 flex-col">
                <Navbar/>
                <main className="flex-1 p-6">
                    {children}
                </main>
            </div>
        </div>
    )
}