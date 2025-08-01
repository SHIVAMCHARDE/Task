import React from "react";
import TracedImage from "../Images/TracedImage.png"; // your transparent image

export default function SectionFour() {
  return (
    <div className="pt-9 bg-[#D9D9D9] flex flex-col md:flex-row items-center gap-10  ">
      {/* Left Image */}
      <div className="flex justify-center md:justify-start w-full md:w-1/2">
        <img
          src={TracedImage}
          alt="How to reach Ekaant"
          className="w-full max-w-md"
        />
      </div>

      {/* Right Text Content */}
      <div className="w-full md:w-1/2 p-8 md:p-0">
    

        {/* By Road */}
        <div className=" mb-6 border-b-2 border-dotted border-gray-400">
          <h3 className="font-[Poppins] font-semibold text-[20px] text-green-900 leading-[155%] capitalize mb-2">
            By Road
          </h3>
          <ul className="list-disc list-inside text-[#003E17] space-y-1 font-[Poppins] mb-3">
            <li>80 Km From Nagpur</li>
            <li>40 Km From Wardha</li>
            <li>Well Connected Via NH-361 And Local Village Roads</li>
            <li>Ample Parking Available At The Property</li>
          </ul>
        </div>

        {/* By Train */}
        <div className="mb-6 pb-4 border-b-2 border-dotted border-gray-400">
          <h3 className="font-[Poppins] font-semibold text-[20px] text-green-900 leading-[155%] capitalize mb-2">
            By Train
          </h3>
          <ul className="list-disc list-inside text-[#003E17]  space-y-1 font-[Poppins]">
            <li>Nearest Railway Station: Seloo (10 Km), Wardha Junction (40 Km)</li>
            <li>Taxis And Local Autos Available From Stations</li>
          </ul>
        </div>

        {/* By Air */}
        <div>
          <h3 className="font-[Poppins] font-semibold text-[20px] text-green-900 leading-[155%] capitalize mb-2">
            By Air
          </h3>
          <ul className="list-disc list-inside text-[#003E17]  space-y-1 font-[Poppins]">
            <li>
              Nearest Airport: Nagpur Dr. Babasaheb Ambedkar International Airport (Approx. 90 Km)
            </li>
            <li>Car Rentals Or Private Taxis Available</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
