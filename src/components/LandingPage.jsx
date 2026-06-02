import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./slider.css";


import { Navigation, Pagination, Autoplay } from "swiper/modules";

import Adds from "./Adds";
import Categories from "./Categories";
import Features from "./Features";
import NewArrivals from "./NewArrivals";
import Products from "./Products";

import img1 from "../assets/images/qurba.jpg";
import img7 from "../assets/images/Landing13.png";
import img8 from "../assets/images/Landing10.png";
import img2 from "../assets/images/Landing6.png";
import img3 from "../assets/images/2ndeditcharity.png";
import img4 from "../assets/images/Landing7.png";
import img6 from "../assets/images/Landing8.png";
import img5 from "../assets/images/5edit.png";
import { Link } from "react-router-dom";
import OurServices from "./OurServices";
import TestimonialSection from "./TestimonalSection";
import LandingProducts from "./LandingProducts";

function LandingPage() {
  return (
    <>
      <Swiper className="hero-swiper relative -top-4 bg-white"
        modules={[Navigation, Pagination, Autoplay]}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 8000 }}
        pagination={{ clickable: true }}
        navigation
      >
      
<SwiperSlide>
         {/* 10 */}
<div className="w-full h-[526px] overflow-hidden object-fill">
  <img
    src={img7}
    alt="Hero"
    className="w-full h-full max-h-full object-fill" 
  />
</div>


        </SwiperSlide>
{/* 9 */}
<SwiperSlide>
         
       <div className="w-full h-[526px] overflow-hidden object-fill">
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
          <div className="w-full h-[600px]">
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
          <div className="w-full h-[526px]">
    <img
      src={img3}
      alt=""
      className="w-full h-full max-h-full object-fill"
    />
  </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="w-full h-[600px]">
    <img
      src={img4}
      alt=""
      className="w-full h-full object-contain"
    />
  </div>
        </SwiperSlide>
        <SwiperSlide>
         
       <div className="w-full h-[526px] overflow-hidden object-fill">
  <img
    src={img5}
    alt=""
    className="w-full h-full max-h-full object-fill"
  />
</div>
 </SwiperSlide>
        <SwiperSlide>
         
       <div className="w-full h-[526px] overflow-hidden object-fill">
  <img
    src={img6}
    alt=""
    className="w-full h-full max-h-full object-fill"
  />
</div>

        </SwiperSlide>
      </Swiper>

      <Categories />
      <LandingProducts />
      <OurServices/>
      <Adds />
      <TestimonialSection/>
      {/* <Products /> */}
    </>
  );
}

export default LandingPage;
