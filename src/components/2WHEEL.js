import React from 'react'

export default function Bike({twowheel}) {
  return (
    <div>
      <h2>Its a {twowheel.color} {twowheel.brand} {twowheel.Model}</h2>
    </div>
  )
}
