import { create } from "domain";
import { createClient } from "./supabase";
import { error } from "console";
export async function createTask(task:{
    title:string
    description:string
    status:string
    priority:string
    category:string
    due_date:string
}){
    const supabase = createClient()

    const{
        data:{user},
    }=await supabase.auth.getUser()
    if(!user){
        throw new Error("User tidak ditemukan")
    }
    return await supabase
    .from("tasks")
    .insert({
        user_id:user.id,
        ...task,
    })
}
export async function getTask() {
    const supabase = createClient()

    const {
        data:{user},
    }=await supabase.auth.getUser()
    if(!user){
        return[]
    }
    const {data,error}=await supabase
    .from("tasks")
    .select("*")
    .eq("user_id",user.id)
    .order("create_at",{ascending:false})
    if(error){
        console.error(error)
        return[]
    }
    return data
}
export async function updateTask(id:string,task:{
    title:string;
    description:string;
    status:string;
    priority:string;
    category:string;
    due_date:string;
}) {
    const supabase =createClient();
    const {error}=await supabase.from("tasks").update(task).eq("id",id);
    return{error};
}
export async function deleteTask(id:string) {
    const supabase = createClient()
    const{error}=await supabase.from("tasks").delete().eq("id",id);
    return{error};
}