import React from 'react'
import img from './images/reactppp.png'
import player from "./images/player.jpg"
export default function Jsexport() {
  return (
    <>
     <div className='bg'>
   <div className='bgg'>
    <ul className='listy'>
      <li className='lii'>HOME </li>
      <li className='lii'>ABOUT</li>
      <li className='lii'>SERVICES</li>
      <li className='lii'>CONTACT US</li>
    </ul>
    </div>
   
    <div  className="reactpng">
    <img src={img} width={750} height={400}/>
     </div>
      <h1 className="headd"> ReactJS</h1>
     
      <h2 className='hh'><b>React is a declarative ,efficient and flexible open source
        JavaScript library for building user interfaces(UIs) </b> </h2>
       
        <div className="divround">
        <div>
          <p className="round1">Learn React</p>
        </div>
        <div>
        <p className="round2">API Reference</p>
        </div>
        </div>
        <h2 className='hh'><b>Create user interfaces from components</b></h2>
        <h3 className='hhh'>React lets you build user interfaces out of individual pieces
          called components.Create your own react components like 
          <span style={{backgroundColor:"#777779ff"}}>Thumbnail,likeButton,Video</span>
          then combine into entire screens,pages,and apps. </h3>
          <h2 className='hh'>Go full=stack with a framework</h2>
          <h3 className='hhh'>React is a library.It lets you put components together,but it doesn't 
            priscribe how to do routng and data fetching.To built an entire app with react,we recommend Full-stack react
            framework like next.js or React router.

          </h3>
          <div className='second'>
          <img src={player} width={200}/>
          <img src={player} width={200}/>
          <img src={player} width={200}/>
          </div>
   </div>
    </>
  )
}

