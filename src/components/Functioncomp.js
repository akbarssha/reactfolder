import React from 'react'
import Car from './4WHEEL'
import Bike from './2WHEEL'
import SHOWROOM from './1SHOWROOM'

export default function Functioncomp() {
  const Twowheeler={brand:"Honda",Model:"Activa",color:"White"}
  const services={products:"Used bike and cars",trust:"5 star reliability"}
  return (
    <>
      <h2>hi</h2>
      <Car brand="Maruti" model="Swift" color="Black"/>
      <Bike twowheel={Twowheeler} />
      <SHOWROOM result={services}/>
    </>
  )
}
