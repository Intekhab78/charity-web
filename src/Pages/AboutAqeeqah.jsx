import React from 'react'
import Test from "../assets/images/testimonal.png";

import bannerbg from "/assets/images/quick/Adds-img2.png";

function AboutAqeeqah() {
  return (
    <>
         <section>
                        <div className='relative w-full bg-cover bg-center bg-fixed py-20 md:py-25 -mt-4 pt-0' 
                  style={{ backgroundImage: `url(${bannerbg})` }}>
                
                  <div className="absolute inset-0 bg-black/40 z-0"></div>
                
                  <div className="relative z-10 text-3xl sm:text-4xl md:text-6xl font-black text-white mb-1 whitespace-nowrap text-center">
                    About Aqeeqah
                  </div>
                </div>
                      </section>

         <section className="flex justify-center py-10">
                <div className="max-w-7xl w-full mx-4 border border-gray-300 rounded-2xl shadow-lg bg-white p-6">
                <p className='leading-relaxed mt-2'>What is Aqeeqah?</p>
                    <p className="text-gray-700 leading-relaxed">
                     At the birth of a child, the Aqiqah (Akika) is performed as part of the Sunnah of the Prophet Muhammad (peace be upon him) and is a virtuous act in Islam . It involves the sacrifice of livestock, such as goats and sheep. It usually takes place on the seventh day after a baby’s birth. However, there’s nothing wrong with doing it at a later time.  </p>
                    <p className="text-gray-700 leading-relaxed mt-2">The sacrifice is then divided between the family members who are carrying out the sacrifice. It’s then handed out to the poor and needy.</p>
                    <p className="leading-relaxed mt-2">Why is Aqiqa important?  </p>
                    <p className="text-gray-700 leading-relaxed mt-2">At Islamic Relief, we have a duty to be there for those who are most in need of our support.</p>
                    <p className="text-gray-700 leading-relaxed mt-2">Millions of people struggle everyday with poverty. Many people go days and months without proper food. Your Aqiqa (Aqeeqah) donation could provide a family with a meal and give them the vital nutrients they need. They would also have the chance to share in the celebration of new life. The reward of this beloved Sunnah, and virtuous act in Islam benefits so many of us.</p>
                    <p className="text-gray-700 leading-relaxed mt-2">The Prophet Muhammad ﷻ provided an Aqiqa to each of his two grandsons, Imam al-Hasan and Imam al-Husain.</p>
                    <p className=" leading-relaxed mt-2">What is the Aqiqa ceremony?  </p>
                    <p className="text-gray-700 leading-relaxed mt-2">The Aqiqa ceremony is often carried out first and then accompanied by a social gathering with family and friends, where a section of the meat is shared as a meal.</p>
                    <p className=" leading-relaxed mt-2">When should you give Aqiqa?  </p>
                    <p className="text-gray-700 leading-relaxed mt-2">An Aqiqa (Akika) usually takes place on the seventh day after a baby’s birth. However, there’s nothing wrong with doing it at a later time.</p>
                    <p className=" leading-relaxed mt-2">Is Aqiqah compulsory?  </p>
                    <p className="text-gray-700 leading-relaxed mt-2">There’s a difference of opinion on whether Aqiqah is a mandatory act or Sunnah Mu’akkadah (an act of worship performed by the Prophet (peace be upon him) continuously). The more dominant opinion is that it’s a Sunnah Mu’akkadah.</p>
                    <p className="text-gray-700 leading-relaxed mt-2"></p>
                </div>
            </section>

            <section className="relative w-full overflow-hidden py-1 ">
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
            </section>
    </>
  )
}

export default AboutAqeeqah