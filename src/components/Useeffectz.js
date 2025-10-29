import React, { useEffect, useState } from 'react'

export default function Useeffectz() {
     const [countz,setCount]=useState(0)
    
     useEffect(()=>{
        console.log("number" +countz);
     },[countz])

     const incrementz=()=> {
        setCount(countz+1)
     }
     const decrementz=()=>{
        setCount(prevcount=>prevcount-1)
     }
     const reset=()=> setCount(0)
  return (
    <div>
        <p>count {countz}</p>
        <button onClick={incrementz}>Increment</button>
        <button onClick={decrementz}>Decrement</button>
        <button onClick={reset}>Reset</button>
      <button onClick={()=>setCount(countz+1)}>Click Me</button>
    </div>
  )
}
