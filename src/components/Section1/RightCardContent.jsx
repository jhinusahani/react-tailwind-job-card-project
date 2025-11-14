import React from 'react'
import { ArrowRight } from 'lucide-react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between '>
            <h2 className='bg-white text-2xl font-medium rounded-full h-10 w-10 flex justify-center items-center'>{props.id+1}</h2>
            <div>   
                <p className=' text-shadow-2xs mb-15 text-xl leading-relaxed text-white'>Prime customers, that have access to bank credit and are satisfied with the current product</p>
          
            <div className='flex justify-between'> 
                <button style={{backgroundColor:props.color}} className=' text-white font-medium px-8 py-3 rounded-full '>{props.tag}</button>
                <button style={{backgroundColor:props.color}} className='  text-white font-medium px-4 py-3 rounded-full mb-'><ArrowRight size={18} /></button>
              </div>
            </div>
          </div>
  )
}

export default RightCardContent
