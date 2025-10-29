import React, { useRef } from 'react'

export default function UserefFocus() {
    const inputref=useRef(null) //create ref object

    const handleFocus=()=>{     //define a function to focus on input
        inputref.current.focus()//access the actual DOM node
    }

  return (
    <div>
      {/*attach ref to input*/} 
    <input ref={inputref} type="text" />

    {/*when button click, input is focused*/}
    <button onClick={handleFocus}>FOCUS</button>

    </div>
  )
}
