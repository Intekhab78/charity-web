import React from 'react'
import bannerbg from "/assets/images/quick/Adds-img2.png";
import NewArrivals from '../components/NewArrivals';
import Testimonial from '../components/TestimonalSection';
import Test from "../assets/images/testimonal.png";

function Qurbani() {
  return (
    <>
      <section>
        {/* <div className='relative w-full bg-cover bg-center bg-fixed py-20 md:py-39 -mt-4 pt-0' 
        style={{ backgroundImage: `url(${bannerbg})` }}>
              <div className="absolute inset-0 bg-black/75"></div>
          <div className='text-3xl sm:text-4xl md:text-6xl font-black text-white mb-1 whitespace-nowrap text-center '>
            About Us
          </div>
        </div> */}
        <div className='relative w-full bg-cover bg-center bg-fixed py-20 md:py-25 -mt-4 pt-0' 
  style={{ backgroundImage: `url(${bannerbg})` }}>

  <div className="absolute inset-0 bg-black/40 z-0"></div>

  <div className="relative z-10 text-3xl sm:text-4xl md:text-6xl font-black text-white mb-1 whitespace-nowrap text-center">
    Qurbani
  </div>
</div>
      </section>
<NewArrivals departmentName="Qurbani"/>

 <section className="relative w-full overflow-hidden py-1 mb-10">
        {/* Parallax Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed z-0"
          style={{ backgroundImage: `url(${Test})` }}
        />
      
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0d3058]/95 via-[#0e3d73]/85 to-[#0d3058]/95 backdrop-blur-[2px] z-0" />
      
        {/* Decorative Blurs */}
        <div className="absolute top-[-200px] left-[-200px] w-[450px] h-[450px] bg-[#c28b5a]/10 rounded-full blur-[140px] z-0" />
        <div className="absolute bottom-[-200px] right-[-200px] w-[450px] h-[450px] bg-blue-500/10 rounded-full blur-[140px] z-0" />
      
        {/* CONTENT */}
        <div className="relative z-10 max-w-7xl ml-30  flex flex-col justify-center lg:flex-row items-center lg:items-start gap-14 py-10">
          {/* Video */}
          <div className="w-full lg:w-1/2 rounded-2xl overflow-hidden shadow-xl border border-white/20">
            <iframe
              className="w-full aspect-[16/9]"
              src="https://www.youtube.com/embed/UWvBHetBnx8"
              title="Qurbani Easy"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
      
          {/* Text */}
          <div className="w-full lg:w-1/2 text-white space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold leading-snug">
              The Concept of Qurbani
            </h2>
      
            <p className="text-white/85 leading-relaxed text-lg">
              <span className="font-semibold italic text-[#c28b5a]">
                “Charity does not decrease wealth.” — Prophet Muhammad ﷺ
              </span>
              <br />
                Qurbani is more than just a sacrifice; it is a testament of devotion to Allah (SWT) and a continuation of the legacy of Prophet Ibrahim (AS). It is a moment to reflect on our blessings and share them with those less fortunate. It is not the meat or the blood that reaches Allah, but the piety (Taqwa) from your hearts.
            </p>
          </div>
        </div>
      </section>

     <div className=' w-full mb-0'>
             <Testimonial/>
         </div>
     
    </>
  )
}

export default Qurbani
