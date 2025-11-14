
import LeftContent from './LeftContent'
import React from 'react'
import RightContent from './RightContent'

const page1Content = (props) => {
  return (
    <div className='pb-16 pt-6 px-18  items-center flex gap-10 h-[90vh] '>
      <LeftContent />
      <RightContent users={props.users} />
    </div>
  )
}

export default page1Content;
