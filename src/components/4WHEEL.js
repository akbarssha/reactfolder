import React from 'react'

export default function Car(props) {
  return (
    <div>
      <h2>Its a {props.color} {props.brand} {props.model}</h2>   
    </div>
  )
}
