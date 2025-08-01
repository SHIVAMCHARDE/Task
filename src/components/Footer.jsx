import React from "react";

export default function Footer() {
  return (
    <footer className="bg-green-900 text-white px-6 py-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-6">
        {/* Left Column */}
        <div className="text-left font-[Poppins] font-normal not-italic uppercase tracking-normal">
  <p className="  md:text-[34px]  leading-[155%]">
    WE’D LOVE TO HELP YOU <br />
    PLAN YOUR PEACEFUL <br />
    ESCAPE.
  </p>
</div>


        {/* Right Column */}
        <div className="text-left text-sm sm:text-base space-y-1">
          <p><strong>CALL/WHATSAPP:</strong> +91 9988776655</p>
          <p><strong>EMAIL:</strong> EKANT@NEAVE.TECH</p>
          <p><strong>INSTAGRAM:</strong> EKANT</p>
          <p>
            <strong>LOCATION:</strong> NEAR BOR TIGER RESERVE, <br />
            WARDHA, MAHARASHTRA
          </p>
        </div>
      </div>
    </footer>
  );
}
