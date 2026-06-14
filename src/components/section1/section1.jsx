import React from 'react'
import Navbar from './navbar.jsx'
import Content from './page1content.jsx'
const section1 = (props) => {
    
  return (
    <div className='h-screen w-full bg-white-500'>
        <Navbar/>
        <Content users={props.users}/>
    </div>
  )
}

export default section1