import React from 'react'

const Footer = () => {
//  const currentyear = new Date().getFullYear();
  return (
   <footer className='bg-black text-white  p-2 px-4 w-full  '>
   <p className='text-center font-bold text-4xl flex justify-center gap-2'> <img className="invert brightness-0 "src="/gym.png" width={44}alt="" /> UFB </p> 
    <p className='font-bold text-center text-white'> 9205542479</p>
    <p className='font-bold text-center text-white'>Sultanpur , New Delhi 110030 </p>
   </footer>
  )
}

export default Footer
