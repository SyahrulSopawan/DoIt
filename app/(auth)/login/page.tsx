"use client"
import { useState } from "react"
import {Login} from "@/lib/auth"
import { useRouter } from "next/navigation"

export default function LoginPage(){
  const router = useRouter()

  const [email,setEmail]= useState("")
  const [password,setPassword] = useState("")

  async function handleLogin(e:React.FormEvent) {
    e.preventDefault()
    
    const {error} = await Login(
      email,
      password
    )
    if(error){
      alert(error.message)
      return
    }
    router.push("/dashboard")
  }
  return(
    <div>
      <h2 className="mb-6 text-xl font-semibold text-white text-center">login</h2>
      <form className="space-y-4"onSubmit={handleLogin}>
        <input type="email" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} className="w-full rounded-lg border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-slate-500"/>
        <input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} className="w-full rounded-lg border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-slate-500"/>
        <button type="submit" className="w-full rounded-lg bg-white font-medium text-slate-950 transtition my-7 py-2 hover:opacity-90">Login</button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">Dont have an account? <a href="/register" className="text-white hover:underline">Register</a></p>
    </div>
  )
}