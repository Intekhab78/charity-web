// import React from 'react'

// function OurServices() {
//   return (
//      <section className="py-16 bg-gray-50">
//   <h2 className="text-center text-xl font-semibold text-gray-700 mb-12 tracking-widest">
//     OUR SERVICES
//   </h2>

//   <div className="flex gap-8 justify-center items-start px-6 overflow-x-auto whitespace-nowrap">

//     {/* Card 1 */}
//     <div className="bg-white min-w-[300px] rounded-2xl shadow-md border border-gray-200 p-6 text-center hover:shadow-xl transition-all">
//       <img
//         src="/images/sadaqah.jpg"
//         alt="Sadaqah"
//         className="w-full h-48 object-cover rounded-xl mb-5"
//       />
//       <h3 className="text-xl font-semibold text-gray-800 mb-2">Sadaqah</h3>
//       <p className="text-gray-600 mb-6">Alleviate poverty and earn immense reward.</p>
//       <button className="w-full bg-[#c28b5a] text-white py-3 rounded-lg hover:bg-[#a6754a] transition-all font-semibold">
//         Donate Now
//       </button>
//     </div>

//     {/* Card 2 */}
//     <div className="bg-white min-w-[300px] rounded-2xl shadow-md border border-gray-200 p-6 text-center hover:shadow-xl transition-all">
//       <div className="flex justify-center mb-6">
//         <img src="/images/aqiqah-icon.png" alt="Aqiqah" className="h-20" />
//       </div>
//       <h3 className="text-xl font-semibold text-gray-800 mb-2">Aqiqah</h3>
//       <p className="text-gray-600 mb-6">Celebrate new life and fulfill Sunnah.</p>
//       <button className="w-full bg-[#c28b5a] text-white py-3 rounded-lg hover:bg-[#a6754a] transition">
//         Learn About Aqiqah
//       </button>
//     </div>

//     {/* Card 3 */}
//     <div className="bg-white min-w-[300px] rounded-2xl shadow-md border border-gray-200 p-6 text-center hover:shadow-xl transition-all">
//       <img
//         src="/images/qurbani.jpg"
//         alt="Qurbani"
//         className="w-full h-48 object-cover rounded-xl mb-5"
//       />
//       <h3 className="text-xl font-semibold text-gray-800 mb-2">Qurbani</h3>
//       <p className="text-gray-600 mb-6">
//         Fulfill your sacred duty, hassle-free.
//       </p>
//       <button className="w-full bg-[#c28b5a] text-white py-3 rounded-lg hover:bg-[#a6754a] transition">
//         Book Your Qurbani
//       </button>
//     </div>

//   </div>
// </section>

//   );
// }

// export default OurServices
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import React from 'react';
import Sadqah from "../assets/images/OurServices/sadqah2.jpg";
import Aqiqah from "../assets/images/OurServices/aqiqah.jpg";
import Qurbani from "../assets/images/OurServices/qurabani.jpg";
import Test from "../assets/images/testimonal.png";
import { FaQuoteLeft, FaChevronRight, FaQ } from 'react-icons/fa6'; // Import icons
import { motion } from "framer-motion"; // I
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { useNavigate } from "react-router-dom";
import "swiper/css/navigation";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";

const servicesData = [
  {
    title: "Sadaqah",
    image: Sadqah,
    // desc: "Alleviate poverty and earn immense reward. Qurbani Easy proudly offers a dedicated Sadaqah Qurbani Service to help individuals fulfill their religious obligations with ease and sincerity.",
    desc: "Turn your Qurbani into real change.With Qurbani Easy’s Sadaqah Qurbani Service, giving has never been simpler, faster, or more rewarding.Your sacrifice doesn’t just feed families — it restores dignity, hope, and stability to those in urgent need.We manage everything from selection to distribution, ensuring 100% trusted delivery to the deserving.Make a difference that goes beyond the moment and echoes into eternity.Choose ease, choose impact, choose Qurbani Easy — where your generosity becomes life-changing.",
    btnText: "Book Now",
    link : "/Sadaqah"
  },
  {
    title: "Aqiqah",
    image: Aqiqah,
    desc: "Celebrate new life and fulfill a noble Sunnah.Qurbani Easy offers trusted, Shariah-compliant Aqiqah services designed to honour your newborn’s arrival with gratitude and devotion.From selection to sacrifice and distribution, we manage every step with transparency and care.Your Aqiqah reaches deserving families, spreading joy, blessings, and nourishment where it is most needed. Choose ease, trust, and spiritual reward—all in one seamless experience. Welcome your child with a gesture of compassion and faith. Choose Qurbani Easy for a blessed Aqiqah that truly makes a difference.",
    btnText: "Book Now",
    link : "/Aqeeqah"
  },
  {
    title: "Qurbani",
    image: Qurbani,
    desc: "Experience Qurbani with elegance, authenticity, and absolute peace of mind. Qurbani Easy delivers a seamless, premium service crafted for those who value excellence and devotion. From ethical livestock selection to immaculate processing and distribution, every detail reflects precision and care. Your contribution reaches the deserving with dignity—never rushed, never compromisedEnjoy transparency, certified compliance, and refined service from start to finish. Choose sophistication with sincerity—choose Qurbani Easy, the gold standard of Qurbani service.",
    btnText: "Book Now",
    link : "/Qurbani"
  }
];

function OurServices() {
  const navigate = useNavigate();
  return (
    <>
    

<section className="relative w-full overflow-hidden py-1">
      {/* Parallax Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{ backgroundImage: `url(${Test})` }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d3058]/95 via-[#0e3d73]/85 to-[#0d3058]/95 backdrop-blur-[2px]" />

      {/* Decorative Blurs */}
      <div className="absolute top-[-200px] left-[-200px] w-[450px] h-[450px] bg-[#c28b5a]/10 rounded-full blur-[140px]" />
      <div className="absolute bottom-[-200px] right-[-200px] w-[450px] h-[450px] bg-blue-500/10 rounded-full blur-[140px]" />

      {/* Slider */}
      {/* <Swiper
  modules={[Navigation, Autoplay]}
  navigation
  spaceBetween={50}
  slidesPerView={1}
  autoplay={{
    delay: 1000,      
    disableOnInteraction: false, 
  }}
  className="relative max-w-7xl mx-auto px-6"
> */}
<button className="prevBtn absolute left-2 top-60 -translate-y-1/2 z-50 text-red-600 text-6xl">
  <FiChevronLeft />
</button>

<button className="nextBtn absolute right-2 top-60 -translate-y-1/2 z-50 text-red-600 text-6xl">
  <FiChevronRight />
</button>



<Swiper
   modules={[Navigation,Pagination, Autoplay]}
    navigation={{
      nextEl: ".nextBtn",
      prevEl: ".prevBtn",
    }}
    autoplay={{
      delay: 5000,
      disableOnInteraction: false,
    }}
    pagination={{ clickable: true }}
    loop={true}
    slidesPerView={1}
    spaceBetween={50}
  className="relative max-w-7xl mx-auto px-6"
>


        {/* Slide 1 */}
        <SwiperSlide>
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-14 py-10">
            {/* Video */}
            <div className="w-full lg:w-1/2 rounded-2xl overflow-hidden shadow-xl border border-white/20">
              <iframe
                className="w-full aspect-[16/9]"
                src="https://www.youtube.com/embed/UWvBHetBnx8?si=ILRI1ZDIiE4F7fmJ"
                title="Qurbani Easy"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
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
              <p className="text-white/85 leading-relaxed text-lg"> With Qurbani Easy, your Sadaqah becomes impactful and responsibly delivered, reaching families with honor, trust, and transparency—exactly as this sacred act deserves. </p>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-14 py-10">
            {/* Video */}
            <div className="w-full lg:w-1/2 rounded-2xl overflow-hidden shadow-xl border border-white/20">
              <iframe
                className="w-full aspect-[16/9]"
                src="https://www.youtube.com/embed/h4NVpfRRwyE?si=vEViU5_I_1ZY3l6T"
                title="Qurbani Easy"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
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
        </SwiperSlide>

        <SwiperSlide>
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-14 py-10">
            {/* Video */}
            <div className="w-full lg:w-1/2 rounded-2xl overflow-hidden shadow-xl border border-white/20">
              <iframe
                className="w-full aspect-[16/9]"
                src="https://www.youtube.com/embed/UWvBHetBnx8?si=ILRI1ZDIiE4F7fmJ"
                title="Qurbani Easy"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>

            {/* Text */}
            <div className="w-full lg:w-1/2 text-white space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold leading-snug">
                The Concept of Aqeeqah
              </h2>

              <p className="text-white/85 leading-relaxed text-lg">
                <span className="font-semibold italic text-[#c28b5a]">
                  “Charity does not decrease wealth.” — Prophet Muhammad ﷺ
                </span>
                <br />
                Aqeeqah is the Islamic tradition of sacrificing an animal to express gratitude to Allah for the blessing of a newborn child. It acts as a protection for the baby and a means to bring the community together. By performing Aqeeqah, you are not only fulfilling a Sunnah of the Prophet (SAW) but also sharing your joy with the less fortunate by providing them with fresh meat.
              </p>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>

          
    <section className="py-14 bg-gray-50">
      <div className="max-w-8xl mx-auto px-6">
        
        

        {/* Grid Layout */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-12">
          {servicesData.map((service, index) => (
            <div 
  key={index} 
  className="group max-w-[550px]  w-full mx-auto rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full"
>

              {/* Image Container */}
              <div className="relative h-55 overflow-hidden">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors z-10 rounded-2xl" />
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 rounded-2xl"
                />
              </div>

              {/* Content */}
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-gray-900 mb-1 group-hover:text-[#c28b5a] transition-colors text-center">
                  {service.title}
                </h3>
                <p className="text-black-600 mb-6  line-clamp-3 leading-relaxed flex-grow h-70">
                  {service.desc}
                </p>
                <button className="w-full py-4 rounded-xl font-semibold !bg-[#c28b5a] text-white shadow-md hover:bg-[#a6754a] hover:shadow-lg transition-all active:scale-95" onClick={() => navigate(service.link)}>
            {service.btnText}
          </button>
                {/* <button className="w-full py-4 rounded-xl font-semibold !bg-[#c28b5a] text-white shadow-md hover:bg-[#a6754a] hover:shadow-lg transition-all active:scale-95">
                  {service.btnText}
                </button> */}
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </section>
    
{/* <section className='flex bg-blue-300'>
  <div><div className="w-full">
        <div className="rounded-xl overflow-hidden shadow-xl border border-white/10">
          <iframe
            className="w-full aspect-video"
            src="https://www.youtube.com/embed/YOUR_VIDEO_ID?rel=0"
            title="Qurbani Easy"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
      </div></div>
      <div><div className="text-white space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold leading-snug">
          The Concept of Online Qurbani
        </h2>

        <p className="text-white/80 leading-relaxed text-lg">
          <span className="font-semibold italic">“Necessity is the mother of invention.”</span>
          What began as a response to global restrictions has now become a trusted,
          faith-driven solution enabling Muslims worldwide to fulfill their Qurbani obligation with ease.
        </p>

        <p className="text-white/80 leading-relaxed text-lg">
          By Allah’s grace, Qurbani Easy ensures every sacrifice is carried out with full Shariah integrity and delivered to those who truly need it — with dignity, transparency, and trust.
        </p>
      </div></div>
</section> */}


    </>
  );
}

export default OurServices;