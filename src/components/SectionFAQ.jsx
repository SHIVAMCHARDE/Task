import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";


export default function SectionFAQ() {
  const faqs = [
    { question: "Is The Ekaant Child-Friendly?", answer: "Yes, Children Love The Open Spaces, Animals, And Orchard Walks. We Also Have Kid-Safe Areas And Swings." },
    { question: "Is There Mobile Network Or Internet?", answer: "Mobile Networks Are Patchy (Which Is A Blessing!), But We Do Provide Limited Wi-Fi For Emergencies." },
    { question: "Can We Spot Tigers Or Wildlife Here?", answer: "Bor Tiger Reserve Is Known For Its Tiger Sightings. While We Cannot Guarantee Sightings, Safaris Can Be Arranged, And Wildlife Often Visits The Nearby Buffer Zones." },
    { question: "Is Food Included In The Stay?", answer: "Yes, We Offer Delicious Home-Style Maharashtrian Meals Made With Locally Sourced Organic Ingredients." },
    { question: "Do You Allow Pets?", answer: "Yes! Ekaant Is Pet-Friendly. We Just Ask That Pets Are Kept On Leash And Do Not Disturb The Wildlife." },
    { question: "What Is The Best Time To Visit?", answer: "October To March Is Ideal, With Pleasant Weather And Clear Skies For Stargazing. Monsoon (July-Sept) Is Lush And Magical, Too." },
  ];

  const [openIndex, setOpenIndex] = useState(null);
  const toggleFAQ = (index) => setOpenIndex(openIndex === index ? null : index);

  return (
    <div className="max-w-6xl mx-auto px-6 py-16 text-center">
<div className="flex items-center justify-center mb-10 w-full px-4">
  {/* Left Line */}
  <div className="flex-grow border-t border-green-800 opacity-30"></div>

  {/* Heading Capsule */}
  <div className="px-6 py-2 mx-4 border border-green-800 rounded-full">
    <h2 className="text-green-800 font-semibold text-xs sm:text-sm md:text-lg lg:text-2xl text-center whitespace-nowrap">
      FREQUENTLY ASKED QUESTIONS (FAQs)
    </h2>
  </div>

  {/* Right Line */}
  <div className="flex-grow border-t border-green-800 opacity-30"></div>
</div>




      {/* FAQ Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {faqs.map((faq, index) => (
          <div key={index} className="border border-green-200 rounded-lg text-left overflow-hidden">
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center px-4 py-3 bg-white text-green-800 font-medium hover:bg-green-50 transition"
            >
              <span>Q. {faq.question}</span>
              <FaChevronDown
                className={`transform transition-transform duration-300 ${openIndex === index ? "rotate-180" : "rotate-0"}`}
              />
            </button>
            {openIndex === index && (
              <div className="px-4 py-3 bg-green-50 text-gray-700 text-sm">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
