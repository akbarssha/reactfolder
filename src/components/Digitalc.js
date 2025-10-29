import React, { useEffect, useState } from 'react'
import "./Digitalc.css"
export default function Digitalc() {
     const[time,setTime]=useState(new Date())
    
        useEffect(()=>{
            const timer=setInterval(()=>{
                setTime(new Date())
            },1000)
    
            return ()=>clearInterval(timer)
        },[])
    
        const formattedTime=time.toLocaleTimeString()
  return (
    <div className="cntnr">
      <h1 className='clockdisplay'>TIME : {formattedTime}</h1>

    </div>
  )
}
