import React from 'react'
import bannerbg from "/assets/images/quick/Adds-img2.png";
import pdf from "../assets/images/maktaba-shah.pdf"
import Categories from '../components/Categories';
import Test from "../assets/images/testimonal.png";
import Testimonial from '../components/TestimonalSection'

function Sadaqah() {
  return (
    <>
      <section>
       
        <div className='relative w-full bg-cover bg-center bg-fixed py-20 md:py-25 -mt-4 pt-0' 
  style={{ backgroundImage: `url(${bannerbg})` }}>

  <div className="absolute inset-0 bg-black/40 z-0"></div>

  <div className="relative z-10 text-3xl sm:text-4xl md:text-6xl font-black text-white mb-1 whitespace-nowrap text-center">
    Sadaqah
  </div>
</div>
    <div className="mt-10 ml-65  w-full items-center flex justify-center flex-row overflow-visible">
  <Categories currentCategory="Sadqah" />
</div>
      {/* <div className="mt-10 flex justify-center  w-full px-2">
  <div className="items-center ">
    <Categories currentCategory="Sadqah" />
  </div>
</div> */}
{/* <div className="mt-10 flex justify-center overflow-visible">
  <Categories currentCategory="Sadqah" />
</div> */}


      </section>

     
<section className="relative w-full overflow-hidden py-1">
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
        The Concept of Sadaqah
      </h2>

      <p className="text-white/85 leading-relaxed text-lg">
        <span className="font-semibold italic text-[#c28b5a]">
          “Charity does not decrease wealth.” — Prophet Muhammad ﷺ
        </span>
        <br />
                Sadaqah is more than giving—it is a reflection of faith, compassion, and gratitude toward Allah. It transforms blessings into relief for those who struggle silently and carry burdens unseen. Through sincerity and quiet generosity, Sadaqah uplifts the vulnerable, feeds the hungry, and restores dignity to hearts in despair. It is a pathway to divine reward, spiritual purification, and mercy in this life and the next.
      </p>
    </div>
  </div>
</section>
    <div className='m-10 w-full ml-0 mb-0'>
        <Testimonial/>
    </div>
     
     
    </>
  )
}

export default Sadaqah