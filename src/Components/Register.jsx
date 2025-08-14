import React from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
const Register = () => {
//  const currentyear = new Date().getFullYear();
  return (
    <>
    <body className='bg-gradient-to-r from-[#fffafa] to-[#413d46]'>
      

    <div className='md:h-[42vw] h-screen w-full flex flex-col md:flex-row'>
      <div className='register md:w-1/3 w-full  flex  flex-col items-center bg-gradient-to-r from-[#fffafa] to-[#413d46]'>
        <div className='logo font-bold  text-white flex gap-2'>
         <img className=""src="/gym.png" width={44}alt="" /> 
         <p className='mt-0 text-3xl text-black'><Link to="/">UFB</Link>  </p> 
        </div>
      <h1 className='font-bold mt-4 bebas-neue-regular text-4xl'> Become the Part of Our Family</h1>
      <div className='input mt-4 flex flex-col gap-6'>
        <div className='input-1 flex gap-2'>
        <p className='text-3xl font-semibold bebas-neue-regular'>Name:</p><input type="text" className='p-2 rounded-xl outline-0' placeholder="Your name"/>

        </div>
        <div className='input-1 flex gap-2'>
        <p className='text-3xl font-semibold bebas-neue-regular'>Phone No.</p><input type="number" className='p-2 rounded-xl outline-0' placeholder="Your Phone "/>

        </div>
        <div className='input-1 flex gap-2'>
        <p className='text-3xl font-semibold bebas-neue-regular'>Email: </p><input type="email" className='p-2 rounded-xl outline-0' placeholder="Your Email id"/>

        </div>
        <div className='input-1 flex gap-2'>
        <p className='text-3xl font-semibold bebas-neue-regular'>Password: </p><input type="password" className='p-2 rounded-xl outline-0' placeholder="Your Email Password"/>

        </div>

      </div>
        <div className='mt-4'>
          <button className='border-0 text-2xl text-black outline-0 font-semibold rounded-full p-2 px-4 bg-gradient-to-r from-[#3b3b3b] to-[#f8f8f8] cursor-pointer bebas-neue-regular'>  Submit </button>
        </div>
         <div className='plans flex gap-4 mt-8'>
          <p className='text-3xl bebas-neue-regular '> View Our Plans</p>  <img className="invert "width={42}src="/arrow.png" alt="" /> <button className='bebas-neue-regular bg-gradient-to-r from-[#3b3b3b] to-[#f8f8f8]  text-2xl border-0 rounded-full p-2 px-4'> <Link to="/"> Plans</Link></button>
         </div>
      </div>

      <div className='photo md:w-2/3 bg-gradient-to-r from-[#fffafa] to-[#413d46]'> 
        <img  className=" md:h-[42vw] md:w-full w-full h-full"src="/side.jpg" alt="" />

      </div>

    </div>
    </body>
    </>
  )
}

export default Register                                                                 
