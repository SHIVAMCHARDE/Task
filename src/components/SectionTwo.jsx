import React from 'react'
import section2img from "../Images/section2img.png" // your uploaded image

export default function SectionTwo() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
      {/* Left Text Content */}
      <div>
        <h2 className="text-3xl font-bold mb-4">Ekaant (एकांत)</h2>
        <p className="text-[#131212] leading-relaxed mb-6">
          Meaning Solitude In Sanskrit — Was Born From A Simple Yet Powerful Vision: To Create A Space Where
          People Could Escape The Chaos Of Everyday Life And Experience True Peace In The Lap Of Nature.
          Our Retreat Is Designed Around The Principles Of Sustainable Living, Mindful Travel, And Authentic
          Rural Experiences. At Ekaant, You'll Find No Loud Music, No Distractions — Only Nature’s Rhythm,
          Traditional Hospitality, And The Gentle Hum Of Wildlife.
          <br /><br />
          Whether You’re A Solo Traveller Looking For Quiet, A Couple Seeking A Soulful Escape, Or A Family
          Wanting To Introduce Your Children To The Joys Of Rural India — Ekaant Welcomes You With Open Arms
          And A Calm Heart.
        </p>
        <button className="bg-[#003E17] hover:bg-green-800 text-white px-6 py-3 rounded-full flex items-center gap-2">
          Explore More <span className="text-xl">→</span>
        </button>
      </div>

      {/* Right Image */}
      <div>
        <img
          src={section2img}
          alt="Ekaant Retreat"
          className="w-[500px] md:h-[400px] rounded-3xl shadow-lg object-cover"
        />
      </div>
    </div>
  )
}
