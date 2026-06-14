import React from 'react'
import Cards from './rightcard'
const rightcontent = (props) => {
  return (
    <div id='right' className='  flex overflow-x-auto gap-5  h-full w-2/3 p-6  bg-blue-white'>
    {props.users.map((elem,idx) => {
     return <Cards key={idx} id={idx} img={elem.img} tag={elem.tag} color={elem.color}/>
    })}
    
    </div>
  )
}

export default rightcontent
