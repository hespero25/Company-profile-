import React from 'react'

const rightcard1 = (props) => {
  return (
   <div className='absolute h-full w-full  top-0 left-0  p-8 
    flex flex-col justify-between'>
      <h1 className='h-10 w-10 p-2 text-1xl bg-white rounded-full flex justify-center item-center'>{props.id+1}</h1>
      <div>
      <p className='mt-60 w-[90%] text-medium leading-5 text-white'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nam velit sunt aliquid nemo ab itaque!</p>
      </div>
      <div className='flex justify-between '>
      <button style={{backgroundColor:props.color}} className='bg-white rounded-full text-medium  text-lg px-2'>{props.tag}</button>
      <button className=' bg-white rounded-full text-lg ri-arrow-right-line'></button>
      </div>
      </div>    )
}

export default rightcard1
