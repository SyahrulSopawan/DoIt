import {createClient} from "./supabase"

const supabase = createClient()

export async function Login(
    email:string,
    password:string
) {
    return await supabase.auth.signInWithPassword({
      email,
      password,
    })
}

export async function Register(
    fullName:string,
    email:string,
    password:string
) {
    const supabase = createClient()
    const {data,error}=
    await supabase.auth.signUp({
            email,
            password,
})
if(error){
    return{error}
}
if(data.user){
    await supabase.from("profile").insert({
        id:data.user.id,
        full_name:fullName,
    })
}
return{error:null}
}