import React from 'react'
import bannerbg from "/assets/images/quick/Adds-img2.png";
import Img1 from "/assets/images/Testimonials/img1.jpg"
import Img2 from "/assets/images/Testimonials/img2.jpg"
import Img3 from "/assets/images/Testimonials/img3.jpg"
import Img4 from "/assets/images/Testimonials/img4.jpg"


function Testimonials() {
  return (
    <>
        <section>
                        <div className='relative w-full bg-cover bg-center bg-fixed py-20 md:py-25 -mt-4 pt-0'
                            style={{ backgroundImage: `url(${bannerbg})` }}>
        
                            <div className="absolute inset-0 bg-black/40 z-0"></div>
        
                            <div className="relative z-10 text-3xl sm:text-4xl md:text-6xl font-black text-white mb-1 whitespace-nowrap text-center">
                                Testimonials
                            </div>
                        </div>
                    </section>

       <section className="grid grid-cols-2 gap-4 w-[70%] mx-auto mt-10">
  {[Img1, Img2, Img3, Img4].map((img, i) => (
    <div
      key={i}
      className="h-175 overflow-hidden rounded-lg"
    >
      <img
        src={img}
        alt={`Image ${i + 1}`}
        className="w-full h-full object-cover"
      />
    </div>
  ))}
</section>


    </>
  )
}

export default Testimonials