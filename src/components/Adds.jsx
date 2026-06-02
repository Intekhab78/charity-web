
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import bannerbg from "/assets/images/quick/Adds-img2.png";
import constantApi from "../constantApi";
import axios from "axios";
import topi from "/assets/images/quick/cap.png";
import tasbih from "/assets/images/quick/tasbi.png";
import PMat from "/assets/images/quick/goat-icon.png";
import books from "/assets/images/quick/open-book.png";
import QBox from "/assets/images/quick/box.png";
import Itra from "/assets/images/quick/perfume-spray.png";
import Sadaqah from "/assets/images/quick/sadaqah.png";
import Aqeqah from "/assets/images/quick/aqeqah.png";


////////////////
import { FaUsers, FaHandHoldingHeart, FaGift, FaDonate } from "react-icons/fa";
// Replace 'FaGift' or others with icons that match your brand best.

import { useNavigate } from "react-router-dom";
import {
  DEFAULT_COMPANY_ID,
  DEFAULT_LOCATION_ID,
} from "../utils/companySelection";


import img1 from "../assets/images/gall1.jpg";
import img7 from "../assets/images/gall1.jpg";
import img8 from "../assets/images/gall3.jpg";
import img2 from "../assets/images/gall4.jpg";
import img3 from "../assets/images/gall5.jpg";
import img4 from "../assets/images/gall6.jpg";
import img6 from "../assets/images/gall1.jpg";
import img5 from "../assets/images/gall1.jpg";
import { Link } from "react-router-dom";
import OurServices from "./OurServices";
import TestimonialSection from "./TestimonalSection";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./slider.css";


import { Navigation, Pagination, Autoplay } from "swiper/modules";


function Adds() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const image = [Sadaqah, Aqeqah, PMat, tasbih, books, QBox];

  // FIXED IMAGE URL — CORRECT PATH
  const ImageUrl = `${constantApi.imageUrl}/catImage`;

  useEffect(() => {
    const companyId = DEFAULT_COMPANY_ID;
    const locationId = DEFAULT_LOCATION_ID;

    setIsLoading(true);
    axios
      // .get(`${constantApi.baseUrl}/item_department/dropdown-list`)
      .post(
        `${constantApi.baseUrl}/item_department/list/${companyId}/${locationId}`
      )

      .then((res) => {
        console.log(
          "API Response:",
          { companyId, locationId },
          res.data.data
        );

        // SAFETY: Set categories only if data is array
        const nextCategories = Array.isArray(res.data.data) ? res.data.data : [];
        setCategories((prevCategories) =>
          nextCategories.length > 0 ? nextCategories : prevCategories
        );
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return (
      <div className="w-full flex items-center justify-center py-10">
        <p className="text-gray-600 text-lg font-semibold">Loading quick links...</p>
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <div className="w-full flex items-center justify-center py-10">
        <p className="text-red-600 text-lg font-semibold">
          Quick links are not Available
        </p>
      </div>
    );
  }

  const handleCategoryClick = (id) => {
    navigate(`shop-by-category/${id}`);
  };
  return (
    <>
    <section className="mb-10">
<h2 className="text-center font-extrabold !text-4xl">
  Our Achievements
</h2>
     <div
  className="relative w-full bg-cover bg-center bg-fixed py-20 md:py-24"
  style={{ backgroundImage: `url(${bannerbg})` }}
>
  {/* Dark Overlay for contrast */}
  <div className="absolute inset-0 bg-black/75"></div>

  {/* Content Container */}
  <div className="relative z-10 max-w-7xl mx-auto px-4">
    
    {/* FLEX CONTAINER: flex-nowrap forces a single line. justify-between spreads them out. */}
    <div className="flex flex-nowrap justify-between items-start md:items-center text-center gap-2 md:gap-8">

      {/* Item 1: Beneficiaries */}
      <div className="flex flex-col items-center group flex-1">
        {/* Icon: Smaller on mobile, larger on desktop */}
        <FaUsers className="text-green-500 text-3xl md:text-5xl mb-3 md:mb-6 transition-transform group-hover:scale-110" />
        {/* Number: Responsive text size, whitespace-nowrap keeps it on one line */}
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white mb-1 whitespace-nowrap">
          380k<span className="text-green-500">.</span>
        </h2>
        {/* Label */}
        <p className="text-gray-300 text-xs sm:text-sm md:text-lg font-bold uppercase tracking-wider leading-tight">
          Beneficiaries
        </p>
      </div>

      {/* Item 2: Qurbani */}
      <div className="flex flex-col items-center group flex-1 border-l border-white/10">
        <FaHandHoldingHeart className="text-green-500 text-3xl md:text-5xl mb-3 md:mb-6 transition-transform group-hover:scale-110" />
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white mb-1 whitespace-nowrap">
          18,000
        </h2>
        <p className="text-gray-300 text-xs sm:text-sm md:text-lg font-bold uppercase tracking-wider leading-tight">
          Qurbani
        </p>
      </div>

      {/* Item 3: Aqeeqah */}
      <div className="flex flex-col items-center group flex-1 border-l border-white/10">
        <FaGift className="text-green-500 text-3xl md:text-5xl mb-3 md:mb-6 transition-transform group-hover:scale-110" />
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white mb-1 whitespace-nowrap">
          3,200
        </h2>
        <p className="text-gray-300 text-xs sm:text-sm md:text-lg font-bold uppercase tracking-wider leading-tight">
          Aqeeqah
        </p>
      </div>

      {/* Item 4: Sadaqah */}
      <div className="flex flex-col items-center group flex-1 border-l border-white/10">
        <FaDonate className="text-green-500 text-3xl md:text-5xl mb-3 md:mb-6 transition-transform group-hover:scale-110" />
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white mb-1 whitespace-nowrap">
          4,500
        </h2>
        <p className="text-gray-300 text-xs sm:text-sm md:text-lg font-bold uppercase tracking-wider leading-tight">
          Sadaqah
        </p>
      </div>

    </div>
  </div>
</div>
      {/* <section className="quick-links px-6 mb-15">
        <h2 className="text-3xl font-bold mb-6 ml-0 text-left ">Quick Links</h2>
        <div className="flex justify-center items-center gap-16">
          {categories.map((category, index) => (
            <motion.a
              key={index}
              onClick={() => handleCategoryClick(category.id)}
              whileHover={{ y: -4 }}
              className="bg-gray-100 rounded-xl w-[190px] h-[180px] text-center text-[#222] p-5 
        shadow-md transition-all duration-75 hover:bg-red-500 hover:text-white cursor-pointer"
            >
              <div className="h-[90px] flex items-center justify-center mb-3">
                <img
                  src={image[index]} 
                  className="max-h-full"
                />
              </div>

              <p className="font-bold text-xl">{category.itemdeptname}</p>
            </motion.a>
          ))}
        </div>
      </section> */}
    </section>
    <h2 className="text-center pb-5 !text-4xl">Our Gallery</h2>
<Swiper className=" -top-4 bg-white mb-10"
        modules={[Navigation, Autoplay]}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 8000 }}
        pagination={{ clickable: true }}
        navigation
      >
        {/* Slide 1 */}
        
<SwiperSlide>
         {/* 10 */}
       {/* We are forcing 800px height using standard CSS style to test */}
<div className="w-full h-[400px] overflow-hidden object-fill">
  <img
    src={img7}
    alt="Hero"
    className="w-full h-full max-h-full object-fill" 
  />
</div>


        </SwiperSlide>
{/* 9 */}
<SwiperSlide>
         
       <div className="w-full h-[400px] overflow-hidden object-fill">
  <img
    src={img8}
    alt=""
    className="w-full h-full max-h-full object-fill"
  />
</div>

        </SwiperSlide>


        {/* Slide 2 */}
        <SwiperSlide>
          {/* <div
            className="bg-contain bg-no-repeat bg-center py-90 -mt-4"
            style={{ backgroundImage: `url(${img2})` }}
          >
            copy same text or change it
          </div> */}
          <div className="w-full h-[400px]">
    <img
      src={img2}
      alt=""
      className="w-full h-full object-contain"
    />
  </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          {/* <div
            className="bg-contain bg-no-repeat bg-center py-36 -mt-4"
            style={{ backgroundImage: `url(${img3})` }}
          >
            change content if you want
          </div> */}
          <div className="w-full h-[400px]">
    <img
      src={img3}
      alt=""
      className="w-full h-full max-h-full object-fill"
    />
  </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="w-full h-[400px]">
    <img
      src={img4}
      alt=""
      className="w-full h-full object-contain"
    />
  </div>
        </SwiperSlide>
        <SwiperSlide>
         
       <div className="w-full h-[400px] overflow-hidden object-fill">
  <img
    src={img5}
    alt=""
    className="w-full h-full max-h-full object-fill"
  />
</div>
 </SwiperSlide>
        <SwiperSlide>
         
       <div className="w-full h-[400px] overflow-hidden object-fill">
  <img
    src={img6}
    alt=""
    className="w-full h-full max-h-full object-fill"
  />
</div>

        </SwiperSlide>
      </Swiper>
    </>
  );
}

export default Adds;
