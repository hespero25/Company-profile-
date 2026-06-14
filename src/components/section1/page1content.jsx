import React from 'react'
import Leftcontent from './leftcontent'
import Rightcontent from './rightcontent'
const page1content = (props) => {
  return (
    <div className='py-6 gap-10 px-18 flex items-center h-[90vh] '>
      <Leftcontent/>
      <Rightcontent users={props.users}/>
    </div>
  )
}

export default page1content
