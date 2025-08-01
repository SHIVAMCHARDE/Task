import React from "react";

// Import all images
import ImgOne from "../Images/ImgOne_Sec3.png";
import ImgTwo from "../Images/ImgTwo_Sec3.png";
import ImgThree from "../Images/ImgThree_Sec3.png";
import ImgFour from "../Images/ImgFour_Sec3.png";
import ImgFive from "../Images/ImgFive_Sec3.png";
import ImgSix from "../Images/ImgSix_Sec3.png";

export default function SectionThree() {
  const offers = [
    { img: ImgOne, title: "Boutique Farm Stay" },
    { img: ImgTwo, title: "Agro-Tourism Activities" },
    { img: ImgThree, title: "Forest & Wildlife Encounters" },
    { img: ImgFour, title: "Stargazing Nights" },
    { img: ImgFive, title: "Bonfire Evenings" },
    { img: ImgSix, title: "Digital Detox & Wellness" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 text-center">
      {/* Section Title */}
      <h2 className="inline-block bg-white px-6 py-2 rounded-full border border-green-700 text-green-800 font-semibold mb-10">
        WHAT WE OFFER
      </h2>

      {/* Flex Cards */}
      <div className="flex flex-wrap justify-center gap-6">
        {offers.map((offer, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-300 w-full sm:w-[45%] md:w-[30%] max-w-sm"
          >
            <img
              src={offer.img}
              alt={offer.title}
              className="w-full  object-cover"
            />
            <div className="py-4">
              <h3 className="text-gray-800 font-medium">{offer.title}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Book Now Button */}
      <button className="mt-10 bg-[#003E17] hover:bg-green-800 text-white px-6 py-3 rounded-full flex items-center gap-2 mx-auto">
        Book Now <span className="text-xl">→</span>
      </button>
    </div>
  );
}
