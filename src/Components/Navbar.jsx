import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <>
    
      <nav className='bg-black flex p-2 justify-between md:gap-4  gap-16 w-fit  md:w-full top-0 sticky h-15'>
        <div className='logo font-bold  text-white flex gap-2'>
         <img className="invert brightness-0 "src="/gym.png" width={44}alt="" /> 
         <p className='mt-0 text-3xl'><Link to="/">  UFB</Link>  </p> 
        </div>
        <ul className='flex gap-4 font-semibold text-2xl poppins-bold'>
         
         <Link to="/" className='text-white'> Home!</Link>
          <Link className='text-white'to="/Register">Getstart</Link>
            {/* <Link className='text-white'to="/Aboutus">Aboutus</Link> */}
            <Link className='text-white'to="/Aboutus">Plans</Link>
           
        </ul>
      </nav>

    </>
  )
}

export default Navbar
