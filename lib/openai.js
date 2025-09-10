import { OpenAI } from "openai/client.js"; //let's us talk to openai models

//                                     THIS IS OUR AGENTIC AI

//create client of openai
const openai=new OpenAI({
    apiKey : process.env.OPENAI_API_KEY, //put key
      baseURL: "https://openrouter.ai/api/v1", // 👈 route requests to OpenRouter

    dangerouslyAllowBrowser: false //prevents api key exposure to browser
})

export default async function generateResponse(prompt, model="gpt-4o"){
    try{        

//instead of chat also try audio or others maybe later 
const completion = await openai.chat.completions.create({
    model: model,
    messages:[    //fine-tune our model
        {role: "system",
            content:"You're a helpful creative writing assistant"
        },
        {role :"user",
            content : prompt   //api mapping of user input into gpt expected format
        }
    ],
     max_tokens: 500,
    temperature: 0.7 //creativity and randomness of response : 0-factual, 1-creative
});
return completion.choices[0].message.content.trim();    //api mapping of gpt response to usable format of our app
    }catch(err){  //catches error object
        console.error("OpenAI API error",err); //shows message in red unlike log, err object
        throw new Error("Failed to generate response"); //to stop the function and pass the error to function that called it so it can be handled
    }
}