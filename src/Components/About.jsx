import React from "react";
import Profile from "../assets/profile.jpg";

const About = () => {
  return (
    <div id="about" className="flex flex-col mx-20 my-14 items-center justify-center">
      <div className=" flex flex-row m-9 relative ">
        <h1 className="px-8 font-bold text-4xl">About me </h1>
      </div>
      <div className="flex flex-row gap-12 ">
        <div>
          
          <img src={Profile} alt="Profile picture" className=" h-96 " />
        </div>
        <div className="flex flex-col gap-20">
        <div className="flex flex-col  gap-5 ">
          <p>
            I am an experienced Frontend Developer with over a decade of
            professional expertise in the field. Throughout my career, I have
            had the privilege of collaborating with prestigious organizations,
            contributing to their success and growth.
          </p>
          <p>
            My passion for frontend development is not only reflected in my
            extensive experience but also in the enthusiasm and dedication I
            bring to each project.
          </p>
        </div>
        <div className="flex flex-col gap-5 ">
          <div className="flex items-center gap-12  hover:scale-105 transition-transform duration-500" >
            <p className="text-2xl"> HTML & CSS</p> <hr class="w-1/2 h-2 rounded-full border-0 bg-gradient-to-r from-[#DF9808] to-[#B415FF]" />
          </div>
          <div className="flex items-center gap-12  hover:scale-105 transition-transform duration-500">
            <p className="text-2xl"> React JS</p>  <hr class="w-1/2 h-2 rounded-full border-0 bg-gradient-to-r from-[#DF9808] to-[#B415FF]" />
          </div>
          <div className="flex items-center gap-12  hover:scale-105 transition-transform duration-500">
            <p className="text-2xl"> JavaScript</p> <hr class="w-1/2 h-2 rounded-full border-0 bg-gradient-to-r from-[#DF9808] to-[#B415FF]" />
          </div>
          <div className="flex items-center gap-12  hover:scale-105 transition-transform duration-500">
            <p className="text-2xl"> Node & Express</p> <hr class="w-1/2 h-2 rounded-full border-0 bg-gradient-to-r from-[#DF9808] to-[#B415FF]" />
          </div>
          </div>
        </div>
      </div>

      <div className="flex flex-row items-center gap-36 my-16">
        <div className="mb-2 hover:scale-105 transition-transform duration-500">
          <h1 className="bg-gradient-to-r from-[#ff00ff] to-[#00ff0f] text-4xl font-bold  bg-clip-text text-transparent mb-2">10+</h1>
          <p className="font-medium text-xl">YEARS OF EXPERIENCE</p>
        </div>
        <hr />
        <div className="mb-2 hover:scale-105 transition-transform duration-500" >
          <h1 className="bg-gradient-to-r from-[#ff00ff] to-[#00ff0f] text-4xl font-bold  bg-clip-text text-transparent mb-2">10</h1>
          <p>PROJECTS COMPLETED</p>
        </div>
        <hr />
        <div className="hover:scale-105 transition-transform duration-500 mb-2">
          <h1 className="bg-gradient-to-r from-[#ff00ff] to-[#00ff0f] text-4xl font-bold  bg-clip-text text-transparent mb-2">12</h1>
          <p>HAPPY CLIENTS</p>
        </div>
      </div>
    </div>
  );
};

export default About;
