// import { Swiper, SwiperSlide } from "swiper/react";
// import { Pagination, Autoplay } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/pagination";
// import Test from "../assets/images/testimonal.png";


// export default function TestimonialSection() {
//   return (
//     <>
//    <section
//   className="relative w-full h-[400px] bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center"
//   style={{ backgroundImage: `url(${Test})` }}
// >
//   {/* Overlay */}
//   <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

//   {/* Heading above slider */}
//   <h2 className="relative z-10 text-white text-3xl font-semibold mb-4 text-center">
//     Testimonial
//   </h2>

//   {/* Slider container */}
//   <div className="relative z-10 max-w-3xl w-full px-4">
//     <Swiper
//       modules={[Pagination, Autoplay]}
//       pagination={{ clickable: true }}
//       autoplay={{ delay: 5000 }}
//       loop={true}
//       spaceBetween={30}
//       className="text-white"
//     >
//       <SwiperSlide>
//         <TestimonialCard
//           quote="“Me Maktaba Shah waliullah ka shukr guzar hoon aap ne hamare waste se qurbani ke amal ko waqt par mukammal kar dia hame bohot asani ho gai Jazakallah”"
//           name="~ by Minhaj Alam,Mumbai ~"
//         />
//       </SwiperSlide>

//       <SwiperSlide>
//         <TestimonialCard
//           quote="“16 salon se aap ke paas qurbani kara raha hoon Alhamdulillah aap ka nizam bohot achcha hai Shukriya”"
//           name="~ by Abdullateef ~"
//         />
//       </SwiperSlide>

//       <SwiperSlide>
//         <TestimonialCard
//           quote="“Bohot khushi hui message booking ke waqt bhi mil gaya aur qurbani mukammal hone ke bad bhi message mil gaya good effort.”"
//           name="~ by Aleemuddin Khan ~"
//         />
//       </SwiperSlide>
//     </Swiper>
//   </div>
// </section>
//  <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 text-center text-white font-semibold pt-6 pb-6">
//       <div className="bg-black py-6 border border-white hover:opacity-80 cursor-pointer transition rounded-3xl">

//         GOAT SHARE
//       </div>
//       <div className="bg-red-600 py-6 border border-white hover:opacity-80 cursor-pointer transition rounded-3xl">
//         GOAT
//       </div>
//       <div className="bg-green-600 py-6 border border-white hover:opacity-80 cursor-pointer transition rounded-3xl">
//         GOAT QURBANI
//       </div>
//     </div>
// </>
//   );
// }

// function TestimonialCard({ quote, name, title }) {
//   return (
//     <div className="bg-white/10 border border-white/20 rounded-2xl p-8 shadow-xl text-center backdrop-blur-md">
//       <p className="text-lg md:text-xl font-medium text-white leading-relaxed">
//         “{quote}”
//       </p>
//       <div className="mt-6">
//         <h3 className="text-base font-semibold text-indigo-300">{name}</h3>
//         <p className="text-sm text-gray-300">{title}</p>
//       </div>
//     </div>
//   );
// }
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Test from "../assets/images/testimonal.png";
import { FaQuoteLeft, FaChevronRight, FaQ } from 'react-icons/fa6'; // Import icons
import { motion } from "framer-motion"; // Import framer-motion

export default function TestimonialSection() {
  // Animation variants for Framer Motion
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <>


      <section className="relative w-full overflow-hidden py-9">
        {/* Background with Parallax Effect - Requires a parent relative container */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
          style={{ backgroundImage: `url(${Test})` }}
        />

        {/* Complex Gradient Overlay - A more modern, multi-layered gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#141E30]/90 via-[#243B55]/80 to-[#141E30]/90 backdrop-blur-sm" />

        {/* Decorative Elements - Adds visual interest behind the content */}
        <div className="absolute top-0 left-0 -translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-6xl mx-auto px-4">
          {/* Heading Section */}
          <div className="text-center mb-12">
            <h2 className="!text-4xl md:text-7xl font-extrabold text-white mb-4 tracking-tight">
              What Our Community Says
            </h2>
            {/* <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Discover the experiences and stories from those who have trusted us with their Qurbani.
            </p> */}
          </div>

          {/* Slider Container - Improved structure and spacing */}
          <div className="max-w-4xl mx-auto relative">
             {/* Left Quote Icon - Adds a visual cue for the testimonials */}
            <div className="absolute top-4 left-4 md:-left-10 text-indigo-400 opacity-20 text-6xl md:text-8xl z-0">
              <FaQuoteLeft />
            </div>

            <Swiper
              modules={[Pagination, Autoplay]}
              pagination={{
                clickable: true,
                // Custom pagination styling
                renderBullet: (index, className) => {
                  return `<span class="${className} !bg-indigo-400 !w-3 !h-3 !opacity-50 hover:!opacity-100 !transition-opacity"></span>`;
                },
              }}
              autoplay={{ delay: 6000, disableOnInteraction: false }}
              loop={true}
              spaceBetween={40}
              className="relative z-10 !pb-12" // Add padding for pagination bullets
            >
              <SwiperSlide>
                <TestimonialCard
                  quote="Me Maktaba Shah waliullah ka shukr guzar hoon aap ne hamare waste se qurbani ke amal ko waqt par mukammal kar dia hame bohot asani ho gai Jazakallah"
                  name="Minhaj Alam"
                  location="Mumbai"
                  // avatar="path/to/avatar1.jpg" // Add an optional avatar
                />
              </SwiperSlide>
              <SwiperSlide>
                <TestimonialCard
                  quote="16 salon se aap ke paas qurbani kara raha hoon Alhamdulillah aap ka nizam bohot achcha hai Shukriya"
                  name="Abdullateef"
                  // location="City, Country"
                  // avatar="path/to/avatar2.jpg"
                />
                
              </SwiperSlide>
              <SwiperSlide>
                <TestimonialCard
                  quote="Bohot khushi hui message booking ke waqt bhi mil gaya aur qurbani mukammal hone ke bad bhi message mil gaya good effort."
                  name="Aleemuddin Khan"
                  // location="City, Country"
                  // avatar="path/to/avatar3.jpg"
                />
              </SwiperSlide>
              
            </Swiper>
          </div>
        </div>
      </section>

      {/* Call to Action (CTA) Section - Redesigned for better visual hierarchy and modern look */}
      <section className="bg-gray-100 ">
      {/* <section className="bg-gray-100 py-1"> */}
        <div className="max-w-6xl mx-auto px-4 ">
         {/* <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 text-center text-white font-semibold pt-6 pb-6 gap-15">
      <div className="bg-black py-6 border border-white hover:opacity-80 cursor-pointer transition rounded-3xl">
        GOAT SHARE
      </div>
      <div className="bg-red-600 py-6 border border-white hover:opacity-80 cursor-pointer transition rounded-3xl">
        GOAT
      </div>
      <div className="bg-green-600 py-6 border border-white hover:opacity-80 cursor-pointer transition rounded-3xl">
        GOAT QURBANI
      </div>
    </div> */}
    
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
       
            {/* Card 1: Goat Share */}
            {/* <motion.div variants={itemVariants} className="group relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-black opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
              <div className="p-6 flex flex-col h-full justify-between">
                <div>
                  <div className="p-3 bg-gray-100 rounded-lg w-fit mb-4 group-hover:bg-gray-200 transition-colors">
                    <FaQ className="text-2xl text-gray-800" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-black transition-colors">GOAT SHARE</h3>
                  <p className="text-gray-600">Contribute a share towards a Qurbani.</p>
                </div>
                <div className="mt-6 flex items-center text-gray-800 font-semibold group-hover:text-black transition-colors">
                  <span>Learn More</span>
                  <FaChevronRight className="ml-2 text-sm group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div> */}

            {/* Card 2: Goat */}
            {/* <motion.div variants={itemVariants} className="group relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-red-100 cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-700 opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
              <div className="p-6 flex flex-col h-full justify-between">
                <div>
                  <div className="p-3 bg-red-50 rounded-lg w-fit mb-4 group-hover:bg-red-100 transition-colors">
                    <FaQ className="text-2xl text-red-600" />
                  </div>
                  <h3 className="text-xl font-bold text-red-600 mb-2 group-hover:text-red-700 transition-colors">GOAT</h3>
                  <p className="text-gray-600">Select a full goat for your Qurbani.</p>
                </div>
                <div className="mt-6 flex items-center text-red-600 font-semibold group-hover:text-red-700 transition-colors">
                  <span>Learn More</span>
                  <FaChevronRight className="ml-2 text-sm group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div> */}

            {/* Card 3: Goat Qurbani */}
            {/* <motion.div variants={itemVariants} className="group relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-green-100 cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-green-700 opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
              <div className="p-6 flex flex-col h-full justify-between">
                <div>
                  <div className="p-3 bg-green-50 rounded-lg w-fit mb-4 group-hover:bg-green-100 transition-colors">
                    <FaQ className="text-2xl text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-green-600 mb-2 group-hover:text-green-700 transition-colors">GOAT QURBANI</h3>
                  <p className="text-gray-600">Complete Qurbani service with a full goat.</p>
                </div>
                <div className="mt-6 flex items-center text-green-600 font-semibold group-hover:text-green-700 transition-colors">
                  <span>Learn More</span>
                  <FaChevronRight className="ml-2 text-sm group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div> */}

          </motion.div>
        </div>
      </section>
    </>
  );
}

// Redesigned Testimonial Card Component
function TestimonialCard({ quote, name, location, avatar }) {
  return (
    <div className="relative bg-white/10 border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl text-center backdrop-blur-lg overflow-hidden">
      {/* A subtle internal glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      
      {/* Small quote icon at the top of the card */}
      <div className="mb-6 text-indigo-300 text-3xl">
        <FaQuoteLeft className="mx-auto" />
      </div>

      <p className="text-xl md:text-2xl font-medium text-white leading-relaxed mb-8 relative z-10">
        {quote}
      </p>

      <div className="flex flex-col items-center">
        {/* Optional Avatar */}
        {avatar && (
          <img src={avatar} alt={name} className="w-16 h-16 rounded-full mb-4 border-2 border-indigo-300 object-cover shadow-md" />
        )}
        <h3 className="text-lg font-bold text-indigo-300 mb-1">{name}</h3>
        {location && (
          <p className="text-sm font-medium text-gray-400">{location}</p>
        )}
      </div>
    </div>
  );
}