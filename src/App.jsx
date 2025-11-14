import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {
  const users = [
  {
    img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    tag:'Satisfied',
    color:'royalblue',
    intro:''
  },
   {
    img:'https://images.unsplash.com/photo-1549692520-acc6669e2f0c?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c29mdHdhcmUlMjBlbmdpbmVlcnxlbnwwfHwwfHx8MA%3D%3D',
    tag:'Underserved',
    intro:'',
    color:'green'
  },
 
  ]
  return (
 <div>
  <Section1 users={users} />
  <Section2 />
 </div>
    
  )
}

export default App
