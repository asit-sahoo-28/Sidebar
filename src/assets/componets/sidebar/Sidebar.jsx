import React, { useState } from 'react'
import { Menu } from 'lucide-react'
import "./Sidebar.css"
const Sidebar = () => {
    
    const [open,setOpen]=useState(false);


  return (
    <div>
        <button className='btn-toggle'onClick={()=>setOpen(!open)}>
            <Menu size={24}/>
            
        </button>
        <div className={`sidebar ${open?"open":""}`}>
            <nav className='nav-menu'>
            <a href="#Home" className='nav-item'>Home</a>
            <a href="#About" className='nav-item'>About</a>
            <a href="#Service" className='nav-item'>Service</a>
            <a href="#Contact" className='nav-item'>Contact</a>
            <a href="#Settings" className='nav-item'>Settings</a>
         </nav>
        </div>
    </div>
  )
}

export default Sidebar