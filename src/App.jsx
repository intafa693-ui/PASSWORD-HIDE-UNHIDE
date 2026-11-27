import React from 'react'
import { useState } from 'react'
const App = () => {
 const [bulean, setBulean] = useState(false)
  return (
    <div className='flex justify-center mt-20 gap-3'>
      <input type={bulean ? 'password' : 'text'} className='py-3 px-2 bg-amber-200 text-xl font-normal rounded outline-none'
         />
      <button onClick={()=>{
        setBulean(!bulean)
      }}  className='py-3 cursor-pointer px-2 bg-blue-800 rounded text-xl font-bold active:scale-95 '>{bulean ? 'UnHide' : 'Hide'}</button>
    </div>
  )
}

export default App
