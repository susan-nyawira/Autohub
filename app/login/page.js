"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"


export default function Login(){
    const router=useRouter()
    const[email,setEmail]=useState("")
    const[passward,setPasssward]=useState("")


    const handleSubmit=async (e)=>{
        e.preventDefault()
        //it collects all input values into one object
        const formData={
            email,
            passward,
        }
        //sends data to the backend api
        const res=await fetch("/api/login",{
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
        setEmail("")
        setPasssward("")
        //redirects user to home page
        router.push("/")

    }

    return(
        <div className="flex justify-center items-center min-h-screen">
            <div className="w-full max-w-xl p-10 border rounded-lg shadow-sm">
                <h1 className="text-3xl font-bold text-green-700 text-center">Login</h1>
                <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
                  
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
                    onChange={(e)=>setPasssward(e.target.value)}
                    className="border p-3 rounded-md placeholder-gray-500 text-black"
                    />
                    <button className="bg-green-600 text-white py-3 rounded-md">Login</button>

                </form>
                <p className="text-center text-gray-600 mt-4">
                    Don't have an account?
                    <a href="/signup" className="text-green-600 ml-1">Signup</a>
                </p>

            </div>

        </div>
    )
}