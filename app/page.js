'use client' // for csr : taking prompt from user, loading status show, show response to user's query, copy and other browser events

import { useState } from "react";
import { FaSpinner, FaCopy } from "react-icons/fa"; //npm i react-icons

export default function Home() {
  const[prompt, setPrompt]= useState(''); //will need prompt from user
  const[result, setResult]= useState(''); //will need to show result
  const[isLoading, setLoading]= useState(false); //will need loading status while fetching result to show user
  const[error, setError]= useState(''); //will need to show error

  const handleSubmit= async(e)=>{  //send user prompt on submit
    e.preventDefault();
    if(!prompt.trim()) return;
    setLoading(true) 
    setError('') //maybe last response was an error, clear it
    setResult('') //clear last response

    try{
      const response=await fetch('/api/generate', {    //calling api (to fetch response from backend) 
         method: 'POST',     //api call methods defined like this in next
         headers : {            //?
          'Content-Type' : 'application/json'
         },
         body: JSON.stringify({prompt}) //stringify for http request
      })

      const data=await response.json() //parse JSON string response
      if(!response.ok){ throw new Error (data.error || 'Failed to generate text')}
      setResult(data.result)
      
        }catch(err){
          setError(err.message)
        }finally{
           setLoading(false)
          }
  }

  const copyToClipboard=()=>{
     if(result){
      navigator.clipboard.writeText(result);
      alert('Copied to clipboard')
     }
  }
  
  return (
    <div className="min-h-screen bg-gray-50-p-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
              AI Writing assistent 
            </h1>
            <form onSubmit={handleSubmit} className="mb-8">
              <textarea value={prompt} onChange={(e)=>setPrompt(e.target.value)} placeholder="Enter your text to be validated/improved" className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"/>
              <button type="submit" disabled={isLoading || !prompt.trim()} className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition">
                {isLoading ? (
                  <span className="flext items-center">
                    <FaSpinner className="animate-spin mr-2"/> Generating...
                  </span>
                ):('Generate')}
              </button>
            </form>

                       
            {error && (
              <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg"> 
              {/* show error in red */}
                {error} 
                {/* hook */}
              </div>
            )}
              
              {result && (
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Generated Text</h2>
                    <button onClick={copyToClipboard} className="flex items-center text-bluw-600 hover:text-blue-800">
                      <FaCopy className="mr-1"/> Copy
                    </button>
                    
                  </div>
                  <div className="prose max-w-none whitespace-pre-wrap">{result}</div>
                </div>
              )}

            </div>
      </div>
  );
}
