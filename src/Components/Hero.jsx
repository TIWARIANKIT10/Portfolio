import React from "react";
import profile from "../assets/profile.jpg";
import AnchorLink from "react-anchor-link-smooth-scroll";
import resume from "../assets/resume.pdf"

const Hero = () => {
  return (
    <div id='hero' className=" flex flex-col items-center space-y-8  ">
      <img
        src={profile}
        alt="Profile PIc"
        className="h-56 w-56 border-0 rounded-full mt-28"
      />
      <h1 className="text-center w-3/4 text-4xl font-bold">
        <span className="bg-gradient-to-r from-[#ff00ff] to-[#00ff0f] text-4xl font-bold  bg-clip-text text-transparent">
          {" "}
          I'am Ankit Tiwari, 
        </span>
         Frontend and Backend developer based in pokhara
      </h1>
      <p className="w-1/2 text-center text-4xl">
        {" "}
        I am a Frontend developer from Pokhara, Nepal with 1 months of experience
      </p>
      <div className="flex   items-center mb-12 font-medium gap-6 ">
        <div className="rounded-xl cursor-pointer bg-gradient-to-r from-[#ff00ff] to-[#00ffff] p-3 hover:scale-105 hover:border-1  transition-transform duration-500 py-6 px-10 ">
         <AnchorLink offset={50} href='#contact'> Contact With Me </AnchorLink>
        </div>
        <a href={resume} download='Ankit_Tiwari_Resume.pdf'>
        <div className="rounded-xl cursor-pointer  p-3 border-2 hover:border-blue-800 transition-transform duration-500  py-6 px-10  ">
          My resume
        </div>
        </a>
      </div>
    </div>
  );
};

export default Hero;
