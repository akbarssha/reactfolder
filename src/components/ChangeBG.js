import React, { useState } from 'react'

export default function ChangeBG() {
    const [currentColor,setColor]=useState(false)
  return (
    <div style={{backgroundColor:currentColor?"skyblue":"lightpink",
        textAlign:"center"
    }}>
        <h1>Change Background Colour</h1>
      <button onClick={()=>setColor(!currentColor)}>Change BG</button>
    </div>
  )
}
