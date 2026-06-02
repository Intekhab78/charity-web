import React from 'react'
import bannerbg from "/assets/images/quick/Adds-img2.png";
import pdf from "../assets/images/maktaba-shah.pdf"

function About() {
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
    About Us
  </div>
</div>
      </section>
     <section className="flex justify-center py-10">
  <div className="max-w-7xl w-full mx-4 border border-gray-300 rounded-2xl shadow-lg bg-white p-6">
     <p className='text-3xl   font-bold text-black  leading-relaxed mt-2 text-center'>How We Work</p>
    <p className="text-gray-700 leading-relaxed">
           Maktaba Shah Waliullah,HF Trading's Qurbani Online division also arrange Qurbani for the people with limited resources and time, Qurbani Services initiated with a vision to ease logistics/distribution problems of Developed Cities, our dedicated and humble team ensures that the meat is distributed to needy and deserving people. Our team works under the guidance of Islamic scholars and we ensure that all the process is carried out strictly according to Shariah. Besides delivering the meat by hand we have also arranged the packing facility to ensure that the meat reaches to those who are not reachable or out of bound. The cost of skin is donated to different deserving seminaries (Madarsas).</p>
   <p className="text-gray-700 leading-relaxed mt-2">We Pray and request you to Dua that Allah accepts our efforts and enable us to deliver the rights of people to them, May Allah make us Understand the True Meaning of Sunnat e Ibrahim (AS) and accepts the sacrifices(Qurbani) of all Ummah.</p>
   <p className="text-gray-700 leading-relaxed mt-2"></p>
  </div>
</section>
        <section className="flex justify-center py-10">
  <div className="max-w-7xl w-full mx-4 border border-gray-300 rounded-2xl shadow-lg bg-white p-6">
     <p className='text-3xl   font-bold text-black  leading-relaxed mt-2 text-center'>MAKTABA SHAH WALIULLAH</p>
    <p className="text-gray-700 leading-relaxed">
          Maktaba Shah Waliullah & Qurbani Online are brand name of HF Trading which is based at New Delhi, India, working as Islamic Book Publisher and Distributors for last 15 years. The foremost obligation of Maktaba Shah Waliullah,HF Trading is to provide a single point window for Islamic books covering all publishers, thus facilitating their search for variety of subjects and topics published by oodles of Publishers.</p>
   <p className="text-gray-700 leading-relaxed mt-2">Besides this Maktaba Shah Waliullah,HF Trading also selectively engage itself in publishing most authentic Islamic books and reviving, translating old Scholarly works from all major International languages. The main theme of these books is to present the fundamentals of Islam as explained by the most recognized Islamic scholars of the Muslim world in the light of Quran and Hadith.</p>
   <p className="text-gray-700 leading-relaxed mt-2">The other main features of Maktaba Shah Waliullah,HF Trading are as follows: Presenting books free from sectarianism and in accordance with the Qur'an and the Sunnah. Producing books in concise, easy, lucid and comprehensive form for Non Muslims. Working to develop a better understanding of different schools of thought among the Muslims. Catering to the needs of the present-day problems faced by Muslims.</p>
   <p className="text-gray-700 leading-relaxed mt-2"></p>
   <p className="text-gray-700 leading-relaxed mt-2"></p>
  </div>
</section>

      <section>
        <div className="w-full flex justify-center mb-5">
      <div className="w-full max-w-7xl">
        
   <div className="w-full h-[100vh] border rounded-lg overflow-hidden shadow-lg">
          <embed
            src={pdf}
            type="application/pdf"
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
    
      </section> 
    </>
  )
}

export default About