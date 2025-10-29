import React, { useMemo, useState } from 'react'

export default function Usememoz() {
    const[trigger,setTrigger]=useState(false)
    const[text,setText]=useState('')

    const numbers=useMemo(()=>{
        console.log("counting to 10,000...");
        const result=[]
        for (let i=1;i<=10000;i++){
            result.push(i)
        }
        return result
        
    },[trigger])
  return (
    <div>
      <h2>use memo counting example</h2>
      <p>numbers count: {numbers.length}</p>

      <button onClick={()=>setTrigger(t=>!t)}>Recalculate numbers</button>
    </div>
  )
}
