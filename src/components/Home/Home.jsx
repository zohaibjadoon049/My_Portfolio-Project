import React from "react";
import myPic from "../../assets/my pic.jpg";
import "./Home.css";

const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen py-[10rem] px-[8%] md:px-[12%] flex flex-col-reverse md:flex-row justify-between items-center gap-[5rem] md:gap-[8rem] mt-[6rem]"
    >
      {/* Left Content */}
      <div className="flex flex-col items-center md:items-start justify-center text-center md:text-left mt-6 md:mt-10">
        <h1
          className="text-[3.5rem] sm:text-[5rem] md:text-[7rem] font-bold leading-[1.1] text-white"
          style={{ fontFamily: '"Baloo Bhaijaan 2", sans-serif' }}
        >
          Hi, It's <span className="text-[#00ffee]">Zohaib</span>
        </h1>

        <h3 className="text-animation text-[2.2rem] sm:text-[2.8rem] md:text-[3.5rem] my-4 text-white">
          I'm a <span></span>
        </h3>

        <p className="text-[1.4rem] sm:text-[1.5rem] md:text-[1.6rem] font-medium leading-relaxed max-w-[700px] text-white/90 mt-4">
          Software engineer graduate from Sir Syed CASE University Islamabad, Pakistan.
          I found my passion in frontend development. I love turning complex ideas
          into simple, beautiful, and highly functional web applications. I'm
          always eager to learn new technologies and build projects that make a
          real difference for users.
        </p>

        {/* Social Icons */}
        <div className="flex mt-10 mb-10 space-x-6">
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/zohaib-khan-6117b92b2?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            target="_blank"
            rel="noopener noreferrer"
            className="w-[3.8rem] sm:w-[4rem] md:w-[4.5rem] h-[3.8rem] sm:h-[4rem] md:h-[4.5rem] border-2 border-[#00ffee] rounded-full flex justify-center items-center text-[2rem] sm:text-[2.3rem] md:text-[2.5rem] text-[#00ffee] transition duration-300 hover:scale-125 hover:-translate-y-1 hover:bg-[#00ffee] hover:text-black hover:shadow-[0_0_25px_#00ffee]"
          >
            <i className="bx bxl-linkedin"></i>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/zohaibjadoon049"
            target="_blank"
            rel="noopener noreferrer"
            className="w-[3.8rem] sm:w-[4rem] md:w-[4.5rem] h-[3.8rem] sm:h-[4rem] md:h-[4.5rem] border-2 border-[#00ffee] rounded-full flex justify-center items-center text-[2rem] sm:text-[2.3rem] md:text-[2.5rem] text-[#00ffee] transition duration-300 hover:scale-125 hover:-translate-y-1 hover:bg-[#00ffee] hover:text-black hover:shadow-[0_0_25px_#00ffee]"
          >
            <i className="bx bxl-github"></i>
          </a>

          {/* Instagram */}
          <a
            href="#"
            className="w-[3.8rem] sm:w-[4rem] md:w-[4.5rem] h-[3.8rem] sm:h-[4rem] md:h-[4.5rem] border-2 border-[#00ffee] rounded-full flex justify-center items-center text-[2rem] sm:text-[2.3rem] md:text-[2.5rem] text-[#00ffee] transition duration-300 hover:scale-125 hover:-translate-y-1 hover:bg-[#00ffee] hover:text-black hover:shadow-[0_0_25px_#00ffee]"
          >
            <i className="bx bxl-instagram"></i>
          </a>

          {/* Twitter */}
          <a
            href="#"
            className="w-[3.8rem] sm:w-[4rem] md:w-[4.5rem] h-[3.8rem] sm:h-[4rem] md:h-[4.5rem] border-2 border-[#00ffee] rounded-full flex justify-center items-center text-[2rem] sm:text-[2.3rem] md:text-[2.5rem] text-[#00ffee] transition duration-300 hover:scale-125 hover:-translate-y-1 hover:bg-[#00ffee] hover:text-black hover:shadow-[0_0_25px_#00ffee]"
          >
            <i className="bx bxl-twitter"></i>
          </a>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center md:justify-start items-center gap-6">
          {/* Fiverr Hire Button */}
          <a
            href="https://www.fiverr.com/s/7YEKpqy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-3 sm:py-4 px-8 sm:px-10 bg-[#00ffee] text-black text-[1.4rem] sm:text-[1.6rem] font-semibold rounded-[4rem] border-2 border-transparent shadow-[0_0_25px_#00ffee] transition duration-300 hover:scale-105 hover:shadow-[0_0_50px_#00ffee]"
          >
            Hire
          </a>

          {/* Contact Button */}
          <a
            href="#contact"
            className="inline-block py-3 sm:py-4 px-8 sm:px-10 bg-black text-[#00ffee] text-[1.4rem] sm:text-[1.6rem] font-semibold rounded-[4rem] border-2 border-[#00ffee] transition duration-300 hover:bg-[#00ffee] hover:text-black hover:shadow-[0_0_25px_#00ffee]"
          >
            Contact
          </a>
        </div>
      </div>

      {/* Right Image */}
      <div className="home-img relative flex-shrink-0 flex justify-center mt-8 md:mt-0">
        <img
          src={myPic}
          alt="Zohaib"
          className="w-[40vw] sm:w-[30vw] md:w-[18vw] min-w-[180px] sm:min-w-[220px] rounded-full shadow-[0_0_25px_#00ffee] cursor-pointer transition duration-300 ease-in-out hover:shadow-[0_0_10px_#00ffee,0_0_25px_#00ffee,0_0_50px_#00ffee]"
        />
      </div>
    </section>
  );
};

export default Home;
