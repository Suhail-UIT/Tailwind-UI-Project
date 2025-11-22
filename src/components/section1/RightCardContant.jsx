import React from 'react'

const RightCardContant = (props) => {
  return (
    <div className='absolute  top-0 left-0 h-full w-full p-10 flex flex-col justify-between'>
        <h1 className='bg-white w-9 h-9 rounded-full text-2xl font-semibold flex items-center justify-center  '>{props.id+1}</h1>
        <div >
          <p className='text-xl leading-normal text-white mb-10'> Lorem ipsum dolor sit amet, consectetur adipisicing elit. Minima accusamus quisquam sed, vero harum doloremque!</p>
          
          <div className='flex justify-between'>
            <button style={{backgroundColor:props.color}} className='text-white font-medium px-4 rounded-3xl py-2'>{props.tag}</button>

            <button className='bg-blue-600 rounded-full  text-white font-medium px-4 py-2' ><i className="ri-arrow-right-long-line"></i></button>
          </div>
        </div>
      </div>
  )
}

export default RightCardContant