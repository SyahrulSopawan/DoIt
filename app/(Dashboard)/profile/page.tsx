"use client"

import { getProfile, updateProfile, uploadAvatar } from "@/lib/profile"
import { createClient } from "@/lib/supabase"
import { useEffect, useState } from "react"
export default function ProfilePage(){
    const supabase=createClient()
    const [loading,setLoading] = useState(true)
    const [fullName,setFullName] = useState("")
    const [email,setEmail] = useState("")
    const [isEditing,setisEditing] = useState(false)
    const [avatarUrl,setavatarUrl] = useState("")
    const [avatarFile,setavatarFile] = useState<File |null>(null)
    useEffect(()=>{
        loadProfile();
    },[])
    async function loadProfile() {
        const profile=await getProfile();
        const {data:{user},}=
        await supabase.auth.getUser();
        if(profile){
            setFullName(
                profile.full_name||""
            );
            setavatarUrl(
                profile.avatar_url||""
            );
        }
        if(user){
            setEmail(user.email||"");
        }
        setLoading(false)
    }
    async function handleSave() {
        let newAvatarUrl = avatarUrl;
        if(avatarFile){
            const uploaded = await uploadAvatar(avatarFile);
            if(uploaded.error){
                alert(uploaded.error.message);
                return;
            }
            newAvatarUrl = uploaded.url ??"";
        }
        const {error} = await updateProfile(
            fullName,newAvatarUrl
        );
        if(error){
            alert(error.message)
            return;
        }
        setavatarUrl(
            newAvatarUrl
        );
        setavatarFile(null);
        setisEditing(false);
        alert("Profile Changed")
    }
    if(loading){
        return(
            <div className="text-white">Loading...</div>
        );
    }
    return(
        <div className="mx-auto max-w-2xl">
            <h1 className="mb-6 text-3xl font-bold text-white">Profile</h1>
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
                <div className="mb-8 flex flex-col items-center">
                    {avatarUrl ?(
                        <img src={avatarUrl} alt="Avatar" className="h-28 w-28 rounded-full object-cover"/>
                    ):(
                        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-violet-600 text-4xl font-bold text-white">
                            {fullName?.charAt(0).toUpperCase()}
                        </div>
                    )}
                    {
                        isEditing &&(
                            <input type="file" accept="image/*" onChange={(e)=>setavatarFile(e.target.files?.[0]||null)} className="mt-4 text-sm text-slate-300"/>
                        )
                    }
                </div>
                <div className="space-y-6">
                    <div>
                        <label className="mb-2 block text-sm text-slate-400" >Full Name</label>
                        <input value={fullName} disabled={!isEditing} onChange={(e)=>setFullName(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white disabled:opacity-70" />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm text-slate-400" >Email</label>
                        <input value={email} disabled className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white disabled:opacity-70" />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm text-slate-400" >Password</label>
                        <input value="**********" disabled className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white disabled:opacity-70"/>
                    </div>
                    {!isEditing ?(
                        <button onClick={()=>setisEditing(true)} className="rounded-lg bg-violet-600 px-5 py-3 font-mendium text-white trasnsition hover:bg-violet-700">Edit</button>
                    ):(
                        <div className="flex gap-3">
                            <button onClick={handleSave} className="rounded-lg bg-violate-600 px-5 py-3 font-mendium text-white trasnsition hover:bg-violet-700">Save</button>
                        
                            <button onClick={()=>setisEditing(false)} className="rounded-lg bg-slate-700 px-5 py-3 font-mendium text-white trasnsition hover:bg-slate-600">Cancel</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
