import { PrismaClient } from "@prisma/client";
//creating an instance of the prisma
const prisma=new PrismaClient();
//Bcrypt is used to hash passward so we never store them as plain text
import bcrypt from "bcrypt"
export async function POST(req){
    try{
        //extract the json body from the incoming request
        const body=await req.json()
        //pull out the 3 fields we expect from the signup form
        const{name,email,passward}=body
        //check the user with email already exists in this data base
        const existingUser=await prisma.user.findUnique({
            where:{email},

        })
        //if user was found stop here and return an error
        if(existingUser){
            return Response.json(
                {message:"user already exists"},
                {status:400}//400=bad request
            )
        }
        //hash passward before saving
        const hashedPassward=await bcrypt.hash(passward,10)
        //save the new user to the database
        const newUser=await prisma.user.creat({
            data:{
                name,
                email,
                passward:hashedPassward
            }
        })
        //return a success response with a new users data
        return Response.json(
            {
                message:"user created successfully",
                user:newUser,
            },
            {
                status:201 //201=created
            }
        )
    }
    catch(error){
        console.log(error)
        //if anything goes wrong(database down, unexpected error) log it and return 500
        return Response.json(
            {message:"something went wrong"},
            {status:500} //500=internal server error
        )
    }
}