import React from 'react'
import Test from "../assets/images/testimonal.png";

import bannerbg from "/assets/images/quick/Adds-img2.png";

function AboutSadaqah() {
    return (
        <>
            <section>

                <div className='relative w-full bg-cover bg-center bg-fixed py-20 md:py-25 -mt-4 pt-0'
                    style={{ backgroundImage: `url(${bannerbg})` }}>

                    <div className="absolute inset-0 bg-black/40 z-0"></div>

                    <div className="relative z-10 text-3xl sm:text-4xl md:text-6xl font-black text-white mb-1 whitespace-nowrap text-center">
                        About Sadaqah
                    </div>
                </div>
            </section>

            <section className="flex justify-center py-10">
                <div className="max-w-7xl w-full mx-4 border border-gray-300 rounded-2xl shadow-lg bg-white p-6">
                <p className='leading-relaxed mt-2'>What is Sadaqah?</p>
                    <p className="text-gray-700 leading-relaxed">
                     Sadaqah is charity given voluntarily in order to please God.  </p>
                    <p className="text-gray-700 leading-relaxed mt-2">Sadaqah also describes a voluntary charitable act towards others, whether through generosity, love, compassion or faith. These acts are not necessarily physical or monetary. Simple good deeds such as a smile, or a helping hand, are seen as acts of sadaqah.</p>
                    <p className="text-gray-700 leading-relaxed mt-2">The practice of qurbani can be traced back to the Prophet Ibrahim, who dreamed that God ordered him to sacrifice his only son, Ismail. In his devotion to God, Ibrahim agreed to follow his dream and perform the sacrifice. But God intervened and sent a ram to be sacrificed in Ismail’s place.</p>
                    <p className="text-gray-700 leading-relaxed mt-2">Anyone can give sadaqah for any amount. Some of the companions of the Prophet (peace be upon him) were incredibly generous in giving sadaqah often giving away large portions of their wealth and keeping only enough to meet their needs. A good balance for us may be to divide our wealth between that which we need, savings and sadaqah.</p>
                    <p className="text-gray-700 leading-relaxed mt-2">The Prophet (PBUH) would give charity throughout the year but increase his sadaqah during Ramadan. Ibn Abbas (may Allah be pleased with him) said, “The Prophet (PBUH) was the most generous of people, and he was most generous during Ramadan,” (Hadith, Bukhari).</p>
                   <p className='leading-relaxed mt-2'>What does sadaqah mean?</p>
                    <p className="text-gray-700 leading-relaxed mt-2">The literal translation is ‘righteousness’. However, in the modern-day context, it has come to mean ‘voluntary charity’. The word stems from ‘sidq’, which means sincerity. This suggests that sadaqah is a righteous behaviour, which shows sincerity of faith.</p>
                    <p className="text-gray-700 leading-relaxed mt-2"></p>
                </div>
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
        </>
    )
}

export default AboutSadaqah