import React, { useState } from 'react'
import  './CounterApp.css';
export default function Counter() {
    const [count,setCount]=useState(0)

    const handleIncrement=()=>{
      setCount(prevcount=>prevcount+1)
    }
    
    const handleDecrement=()=>{
        setCount(prevcount=>prevcount-1)
    }

    const handleReset=()=>{
        setCount(0)
    }

  return (
    <div style={{textAlign:"center",border:"2px solid",margin:"15px"
        ,marginLeft:"350px",marginRight:"350px"}}>

        <h1>COUNTER APP</h1>
        <p className="ccount">Count {count}</p>
      <div>
        <button className='BTN' onClick={handleIncrement}>INCREMENT</button>
        <button className='BTN' onClick={handleDecrement}>DECREMENT</button>
        <button className='BTN' onClick={handleReset}>RESET</button>
      </div>
    </div>
  )
}
