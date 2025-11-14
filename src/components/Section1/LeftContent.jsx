import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import HeroText from './HeroText'

const LeftContent = () => {
  return (
    <div className='h-full flex flex-col justify-between w-1/4  '>      
      <HeroText />
    <div className='text-9xl mb-3 ml-3 '>
      <ArrowUpRight size={60} />
    </div>
  </div>
  )
}

export default LeftContent
