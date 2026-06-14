import React from 'react'
import Rightcard from './rightcard1'
const rightcard = (props) => {
  return (
    <div className='h-full bg-red-600 shrink-0 overflow-hidden relative w-1/3 rounded-4xl'>
      <img className='h-full w-full object-cover' src={props.img}/>
    <Rightcard id={props.id} tag={props.tag} color={props.color}/>
    
    </div>
  )
}

export default rightcard
