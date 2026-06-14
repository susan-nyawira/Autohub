"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"



export default function Signup(){
    const router=useRouter()
    const[name, setName]=useState("")
    const[email, setEmail]=useState("")
    const[passward, setPassward]=useState("")

    const handleSubmit=async (e)=>{
        e.preventDefault()
        //collects all input values into one object
        const formData={
            name,
            email,
            passward,

        }
        //sends data to the back end api
        const res=await fetch("/api/signup",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(formData)

        })
        //waits for response from the backend
        const data=await res.json()
        console.log(data)
        //clears the form after a successful signup
        setName("")
        setEmail("")
        setPassward("")
        //redirects user to login page
        router.push("/login")
    }
    return(
        <div className="flex justify-center items-center min-h-screen">
            <div className="w-full max-w-xl p-10 border rounded-lg shadow-sm">
                <h1 className="text-3xl font-bold text-green-700 text-center">Create Account</h1>
                <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
                    <input
                    type="text"
                    placeholder="full name"
                    value={name}
                    onChange={(e)=>setName(e.target.value)}
                    className="border p-3 rounded-md placeholder-gray-500 text-black"
                    />
                     <input
                    type="email"
                    placeholder="email address"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    className="border p-3 rounded-md placeholder-gray-500 text-black"
                    />
                     <input
                    type="passward"
                    placeholder="passward"
                    value={passward}
                    onChange={(e)=>setPassward(e.target.value)}
                    className="border p-3 rounded-md placeholder-gray-500 text-black"
                    />
                    <button className="bg-green-600 text-white py-3 rounded-md">Signup</button>

                </form>
                <p className="text-center text-gray-600 mt-4">
                    Already have an account?
                    <a href="/login" className="text-green-600 ml-1">Login</a>
                </p>

            </div>

        </div>
    )
}