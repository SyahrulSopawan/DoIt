"use client"
import { getProfile } from "@/lib/profile"
import { useEffect, useRef, useState } from "react"
import {Logout} from "@/lib/profile"
import { useRouter } from "next/navigation"
export default function Navbar(){
    const [fullName,setFullName] = useState("")
    const [openMenu,setopenMenu] = useState(false)
    const dropdownref = useRef<HTMLDivElement>(null);    
    useEffect(()=>{
        async function load() {
        const profile = await getProfile();
        if(profile){
            setFullName(profile.full_name);
        }
    }
    load();},[]);
    const router = useRouter()
    async function handleLogout(){
        await Logout();
        router.push("/");
    }
    useEffect(()=>{
        function handleclickoutside(event:MouseEvent){
            if(dropdownref.current && !dropdownref.current.contains(event.target as Node)){
                setopenMenu(false)
            }
        }
        document.addEventListener("mousedown",handleclickoutside)
        return()=>{
             document.removeEventListener(
                "mousedown",handleclickoutside
            );
        };
    },[]);

    return(
        <header className="flex h-16 items-center justify-between border-b border-slate-800 bg-slate-900 px-6">
            <div >
                <h2 className="text-lg font-semibold text-white">Dashboard</h2>
            </div>
            <div ref={dropdownref} className="relative">
                <button  className="rounded-lg bg-slate-700 px-8 py-2 text-center items-center hover:bg-slate-600" onClick={()=> setopenMenu(!openMenu)}>
                    <p className="text-sm font-medium text-white">👤 {fullName ||"User"} ▼</p>
                </button>
                {
                    openMenu && (
                        <div className="absolute right-0 mt-2 w-48 overflow-hidden rounded-xl border border-slate-800 shadow-lg bg-slate-700">
                            <button onClick={()=>{
                                setopenMenu(false);
                                router.push("/profile");
                            }} className="block w-full px-4 py-3 text-left text-sm text-white hover:bg-slate-600">
                                👤 Profile
                            </button>
                            <button onClick={()=>{
                                setopenMenu(false);
                                router.push("/setting");
                            }} className="block w-full px-4 py-3 text-left text-sm text-white hover:bg-slate-600">
                                ⚙️ Settings
                            </button>
                            <button className="block w-full px-4 py-3 text-left text-sm text-white hover:bg-slate-600" onClick={handleLogout}>
                               🚪 Logout
                            </button>
                            
                       </div>
                    )
                }
            </div>
        </header>
    )
}