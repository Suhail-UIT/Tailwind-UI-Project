import React from 'react'
import RightCardContant from './RightCardContant'
const RightCard = (props) => {
  return (
    <div className='relative shrink-0 overflow-hidden w-80 h-full rounded-4xl' >
      <img className='h-full w-full object-cover ' src={props.img} alt="error" />

      <RightCardContant color={props.color} id={props.id} tag={props.tag}/>
      
         
    </div>
  )
}

export default RightCard