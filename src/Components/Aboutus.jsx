import React from 'react'

const Aboutus = () => {
  return (
    <>
    <body className='bg-black'>
      

      <div className='md:h-[35vw] h-full bg-black '>
        <div className="cards flex md:flex-row flex-col ml-20 mr-20 md:gap-4  gap-1 ">
          <div className="card1 flex md:w-1/4  w-full flex-col  mt-12 bg-gradient-to-r from-[#fffafa] to-[#413d46] p-2 rounded-xl">
          <div className='flex justify-center items-center'>
            <img width={94} className="rounded-full "src="bacgym.png" alt="" />

          </div>
            <h1 className='text-black font-bold text-center '>1 Month Plan </h1>
            <p className='text-white p-4 text-center'> you will get access to all equipment for next 1 months + trainer </p>
           <div className='flex justify-center'>
             <button className='text-white bg-blue-400 px-8 py-1 font-bold cursor-pointer rounded-xl'> Pay ₹800  </button>

            </div>
          </div>
          <div className="card2 flex md:w-1/4 w-full flex-col mt-12 bg-gradient-to-r from-[#fffafa] to-[#413d46] p-2 rounded-xl">
          <div className='flex justify-center items-center'>
            <img width={94} className="rounded-full "src="bacgym.png" alt="" />

          </div>
            <h1 className='text-black font-bold text-center'> 3 Months Plan </h1>
            <p className='text-white p-4 text-center'> you will get access to all equipment for next 3 months + trainer </p>
            <div className='flex justify-center'>
             <button className='text-white bg-blue-400 px-8 py-1 font-bold cursor-pointer rounded-xl'> Pay ₹2000  </button>

            </div>
          </div>
          <div className="card3 flex md:w-1/4 flex-col mt-12 bg-gradient-to-r from-[#fffafa] to-[#413d46] p-2 rounded-xl">
          <div className='flex justify-center items-center'>
            <img width={94} className="rounded-full "src="bacgym.png" alt="" />

          </div>
          <h1 className='black text-center font-bold'> 6 Months Plan </h1>
            <p className='text-white p-4 text-center'> you will get access to all equipment for next 6 months + trainer </p>
 <div className='flex justify-center'>
             <button className='text-white bg-blue-400 px-8 py-1 font-bold cursor-pointer rounded-xl'> Pay ₹4500 </button>

            </div>
          </div>
          <div className="card4 flex md:w-1/4  w-full flex-col mt-12 bg-gradient-to-r from-[#fffafa] to-[#413d46] p-2 rounded-xl">
          <div className='flex justify-center items-center'>
            <img width={94} className="rounded-full "src="bacgym.png" alt="" />

          </div>
            <h1 className='text-black font-bold text-center'> 12 Months Plan </h1>
            <p className='text-white p-4 text-center'> you will get access to all equipment for next 12 months + trainer </p>
                <div className='flex justify-center'>
             <button className='text-white bg-blue-400 px-8 py-1 font-bold cursor-pointer rounded-xl'> Pay ₹9000  </button>

            </div>
          </div>
        </div>
   
         


      </div>
    </body>
    
    </>
  )
}

export default Aboutus
