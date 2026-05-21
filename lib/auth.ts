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
    email:string,
    password:string
) {
    return await supabase.auth.signUp({
            email,
            password,
})
}