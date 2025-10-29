import React, { useState } from 'react'

export default function UsestateForm() {
const [name,setName]=useState("")
const [email,setEmail]=useState("")

const handleSubmit=(e)=>{
    e.preventDefault()  //prevents page reload
    console.log("Form Submited",{name,email});
    
    //clear inputs after submit
    setName("")
    setEmail("")
}

  return (
    <form onSubmit={handleSubmit}>
        <h2>simple form</h2>
    <div>
        <label>
            name:{""}
            <input type='text' value={name} 
            onChange={(e)=>setName(e.target.value)} placeholder='Enter your name'/>
        </label>
    </div>

    <div>
    <label>
        Email:{""}
        <input type='text' value={email}
        onChange={(e)=>setEmail(e.target.value)} placeholder='Your Email'/>
    </label>
    </div>

    <button type='submit'>SUBMIT</button>
    </form>
  )
}
