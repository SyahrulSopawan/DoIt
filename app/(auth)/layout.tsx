export default function AuthLayout({
    children,
}:{
    children: React.ReactNode
}){
    return(
        <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                <div className="rounded-2x1 border border-slate-800 bg-slate-900 p-8 shadow-xl">
                    <div className="mb-8 text-center">
                        <h1 className="text-3x1 font-bold text-white"> DoIt</h1>
                        <p className="mt-2 text-sm text-slate-400"> Manage your taks efficiently</p>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    )
    
}