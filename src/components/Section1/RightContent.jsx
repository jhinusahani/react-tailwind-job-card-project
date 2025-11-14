import React from 'react'
import RightCard from './RightCard'


const RightContent = (props) => {
  return (
    <div id='right' className='h-full w-3/2 gap- rounded-4xl  p-6 flex flex-nowrap p-6 '>
    {props.users.map(function(elem,idx){
      return <RightCard key={idx} id={idx} color={elem.color} img={elem.img} tag={elem.tag} />
    })}

    </div>
  )
}

export default RightContent