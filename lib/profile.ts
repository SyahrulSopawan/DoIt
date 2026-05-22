
import { createClient } from "./supabase";

export async function getProfile() {
    const supabase = createClient();
    const{data:{user},}=
    await supabase.auth.getUser();

    if(!user) return null;

    const {data} = await supabase.from("profile").select("*").eq("id",user.id).single();

    return data;
}
export async function Logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
}
export async function updateProfile(full_name:string,avatar_url?:string) {
    const supabase = createClient()
    const{
        data:{user},
    }=await supabase.auth.getUser();
    if(!user)return{
        error :{
            message:"User Tidak ditemukan"
        }
    };
    const{error}= await supabase.from("profile").update({full_name,avatar_url})
    .eq("id",user.id);
    return{error}
}

export async function uploadAvatar(file:File) {
    const supabase=createClient()

    const{data:{user}}= await supabase.auth.getUser();
    if(!user){
        return{
            error:{
                message:"User tidak ditemukan"
            },
        };
    }
    const fileName = `${user.id}-${Date.now()}`;
    const {error} = await supabase.storage.from("avatars").upload(fileName,file);
    if(error){
        return{error};
    }
    const {data}=supabase.storage.from("avatars").getPublicUrl(fileName);
    return{
        url:data.publicUrl,
        error:null,
    };
}
