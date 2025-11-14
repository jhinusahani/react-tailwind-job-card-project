import React from 'react'
import { ArrowRight } from 'lucide-react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className=' z-auto ml-25 shrink-0 h-full flex overflow-hidden relative w-100 rounded-4xl '>
      <img className='h-full w-full object-cover' src={props.img} alt="" />
      <RightCardContent id={props.id} color={props.color} tag={props.tag} />
    </div>
  )
}

export default RightCard
