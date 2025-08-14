import React from 'react'
import { Link } from 'react-router-dom'
import Rainbow from './Rainbow'
import Footer from './Footer'

const Home = () => {

  return (
   <>
   
    <body className='bg-gradient-to-r from-[#0f0e0e] to-[#413d46]'>
      
    <div className='md:h-[44vw] h-screen flex flex-col justify-center items-center bg-[url(/bacgym.jpg)] bg-cover bg-center'>
        <h1 className='bangers-regular text-8xl text-white '> <span className='text-red-500'> Ultimate </span> Fitness  <span className='text-red-500'>Box</span> </h1>
        <p className='font-extrabold text-3xl md:mt-4 mt-8 text-red-500'>Train Transform Triumph</p>
        <p className='font-bold text-white text-4xl ml-4 md:0 '> Wake up and Get start <button className='border-2 p-1 rounded-xl mt-6 border-black bg-black text-white cursor-pointer px-2'><Link to="/Register"> Get started</Link></button></p>
      
        </div>
    <div className='separator w-full h-1'>
      <Rainbow/>
       </div>
      <div className='flex md:h-[40vw] h-[190vw] flex-col items-center mt-4 '>
        
        <h1 className='text-white md:text-4xl text-2xl font-bold rammetto-one-regular '> Check out our Plans </h1>
        <div className='flex md:flex-row  w-full p-4 flex-col gap-4'>
            <div className=' bg-gradient-to-r from-[#636060] to-[#000000] md:w-1/2 w-full  md:h-[22vw] h-44vw'>
        <h1 className='text-center font-bold text-4xl text-white mt-4 '> Why UFB ?</h1>  
        
       
        <p className='text-white text-center mt-4 p-8 font-semibold md:block '> 
UFB is a premier fitness platform dedicated to helping you unlock your true potential.
We provide state-of-the-art equipment and highly qualified coaches who work closely with you to build strength, improve endurance, and sculpt your body.
Whether you're a beginner taking your first step into fitness or an athlete aiming for peak performance, UFB offers personalized training programs, flexible schedules,
to Keep you on track. 
          </p>  

        
               
            </div>

            <div className='bg-white  md:w-1/2 w-full  h-[22vw]'>
              <img src="/model2.jpg" alt="" />

            </div>
        </div>

       
    </div>
        <div className='bg-gradient-to-r from-[#747171] to-[#000000] flex flex-col md:block hidden  items-center justify-center  md:h-[22vw]  '>
        <Rainbow/>
          
          <h1 className='text-white wendy-one-regular mt-4 text-4xl text-center '>Become Professional at UFB  </h1>
          <p className='wendy-one-regular text-white text-6xl mt-15 text-center'> Fitness Begins Here — Join UFB Today </p>

        </div>

  
    {/* </div> */}
    <Footer/>
    </body>
   </>
    
  

  )
}

export default Home
