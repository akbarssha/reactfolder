import React, { useReducer, useState } from 'react'

const initialState={
    name:"",email:""
}

function reducer(state,action){
    switch(action.type){
        case "set_name":
            return{...state,name:action.value}
        case "set_email":
            return{...state,email:action.value}
        case "reset":
            return initialState
        default:
            return state        
    }
}

export default function UsereducerForm() {
    const [state,dispatch]=useReducer(reducer,initialState)
    const [submittedData,setSubmittedData]=useState("")
    const handleSubmit=(e)=>{
        e.preventDefault()
        console.log("Form submitted",state);
        setSubmittedData(state)//displays on webpage

        dispatch({type:"reset"})
    }
  return (
    <div>
    <form onSubmit={handleSubmit}>
        <h2>Simple form using Reducer</h2>
    
      <label>
        name:{""}
        <input type='text' value={state.name}
        onChange={
        (e)=>dispatch({type:"set_name",value:e.target.value})
        }
        placeholder="Enter your name"/>
      </label>
    
    <div>
        <label>
            Email:{""}
            <input type='text' value={state.email}
            onChange={(e)=>
                dispatch({type:"set_email",value:e.target.value})
            } 
            placeholder='Your Mail'/>
        </label>
     </div>
      <button >SUBMIT</button>
    </form>
    <div>
        <p>NAME:{submittedData.name}</p>
        <p>Email:{submittedData.email}</p>
    </div>
 </div>

     
  )
}
