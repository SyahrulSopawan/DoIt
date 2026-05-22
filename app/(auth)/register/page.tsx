"use client"

import { useState } from "react"
import {Register} from "@/lib/auth"
import { useRouter } from "next/navigation"

export default function RegisterPage(){
    const router = useRouter()

    const [fullName,setFullName] =useState("")
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")


    async function handleRegister(e:React.FormEvent) {
        e.preventDefault()

        const {error} = await Register(
            fullName,
            email,
            password,
        )
        if(error){
            alert(error.message)
            return
        }
        alert("Register Berhasil!!")

        router.push("/")
    }
    return(
        <div>
            <h2 className="mb-6 text-xl font-semibold text-white text-center">Create Account</h2>
            <form onSubmit={handleRegister} className="space-y-4">
                <input type="text" placeholder="FullName" onChange={(e) =>setFullName(e.target.value)} className="w-full rounded-lg border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-slate-500"/>
                <input type="email" placeholder="Email" onChange={(e) =>setEmail(e.target.value)} className="w-full rounded-lg border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-slate-500"/>
                <input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} className="w-full rounded-lg border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-slate-500"/>

                <button type="submit" className="w-full rounded-lg bg-white font-medium text-slate-950 transtition my-7 py-2 hover:opacity-90">Create Account</button>
            </form>
            <p className="mt-6 text-center text-sm text-slate-400">have an account? <a href="/" className="text-white hover:underline">Login</a></p>
        </div>
    )
}