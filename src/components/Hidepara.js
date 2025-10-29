import React, { useState } from 'react'

export default function Hidepara() {
const [isvisible,setisvisible]=useState(true)

const toggleparagraph=()=>{
    setisvisible(!isvisible)
}
  return (
    <div>
      <button className='BTN' onClick={toggleparagraph}>{isvisible?"Hide Paragraph":
      "Show Paragraph"}</button>

      {isvisible && (
        <p><b>Thise is the paragraph that can be hidden or shown</b></p>
      )}
    </div>
  )
}
