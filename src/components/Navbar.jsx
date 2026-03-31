import React from 'react'
import { Brain , Sun } from 'lucide-react';




const Navbar = () => {
  return (
    <div>
      <div className="nav flex items-center justify-between h-[90px] bg-zinc-900 px-[100px]"></div>
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 flex items-center gap-2 logo flex items-center gap-[10px]">
        <Brain size={40} color='#4f46e5' />
        <span className='text 2xl: font-bold text-white ml-2'>Inspectify</span>


      </div>
      <div className="icons flex items-center gap-[20px]"></div>
      <i className='absolute top-4 right-6 cursor-pointer transition-all hover:text-[#9333ea]'><Sun/></i>
    </div>
  )
}

export default Navbar
