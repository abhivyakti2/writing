import generateResponse from "../../../lib/openai";
import {NextResponse} from "next/server"

//NextResponse → utility from Next.js to send JSON/HTTP responses from API routes.
export async function POST(request){
    try{
        const {prompt, model}=await request.json();   //extract json data sent in request i.e. parse request body as JSON
        if(!prompt){return NextResponse.json(
            {
                error : "Prompt required"
            },
            {status : 400}  
        )}
        const result=await generateResponse(prompt, model);
        return NextResponse.json( 
            {
               result //send as object
            }
        )
    }catch(err){
        return NextResponse.json(
            {
                error: err.message ||"Something went wrong"
            },
            {status: 500}
        )
    }
}