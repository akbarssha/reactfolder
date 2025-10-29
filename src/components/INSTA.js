import React, { useState } from 'react'
import './insta.css'
import freshen from "./images/freshen.jpg"
import player from './images/player.jpg'
export default function INSTA() {
  const [liked, setLiked] = useState(false);

  return (
    <div className='boxx'>
     <div className='pll'> <img src={player} width={30}/></div>
      <p className='namme'> akbarssha vp malappuram</p>

     <div className='frshn'> <img src={freshen} width={200}/>
      
      <i  onClick={() => setLiked(!liked)} className={`fa-heart fa-solid ${liked ? 'liked' : 'fa-regular'}`}></i>
    </div>
    </div>
  );
}
