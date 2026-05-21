export default function Navbar(){
    return(
        <header className="flex h-16 items-center justify-between border-b border-slate-800 bg-slate-900 px-6">
            <div >
                <h2 className="text-lg font-semibold text-white">Dashboard</h2>
            </div>
            <div className="flex items-center gap-3">
                <div className="h-10 w-20 text-center rounded-lg bg-slate-700">
                    <div>
                        <p className="text-sm font-medium text-white">Syahrul</p>
                        <p className="text-xs text-slate-400">Admin</p>
                    </div>
                </div>
                
            </div>
        </header>
    )
}