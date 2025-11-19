import React, { useState } from "react";
import "boxicons/css/boxicons.min.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="fixed top-0 left-0 w-full py-6 md:py-16 px-[8%] md:px-[12%] bg-black/30 backdrop-blur-md flex justify-between items-center z-[50] transition-all duration-300">
      {/* Logo */}
      <a
        href="#home"
        className="text-[2.2rem] md:text-[2.7rem] text-white font-extrabold cursor-pointer transition-transform duration-300 ease-in-out hover:scale-125 drop-shadow-[0_0_25px_#00ffee]"
      >
        Zohaib{" "}
        <span className="text-[#00ffee] drop-shadow-[0_0_25px_#00ffee]">
          Khan
        </span>
      </a>

      {/* Menu Icon (visible only on mobile) */}
      <div
        className="text-[3.6rem] text-[#00ffee] md:hidden cursor-pointer z-[60]"
        onClick={toggleMenu}
      >
        <i className={`bx ${menuOpen ? "bx-x" : "bx-menu"}`}></i>
      </div>

      {/* Navbar Links */}
      <nav
        className={`fixed md:static top-0 right-0 h-screen md:h-auto w-[75%] sm:w-[60%] md:w-auto bg-black/95 md:bg-transparent flex flex-col md:flex-row items-center justify-center gap-10 md:gap-0 transition-all duration-500 ease-in-out ${
          menuOpen
            ? "translate-x-0 opacity-100 visible"
            : "translate-x-full opacity-0 invisible md:visible md:opacity-100 md:translate-x-0"
        }`}
      >
        <a
          href="#home"
          className="text-[2rem] text-[#00ffee] font-medium border-b-[2px] border-[#00ffee] md:ml-16 transition duration-300 ease-in-out"
          onClick={() => setMenuOpen(false)}
        >
          Home
        </a>
        <a
          href="#education"
          className="text-[2rem] text-white font-medium border-b-[2px] border-transparent md:ml-16 hover:text-[#00ffee] hover:border-[#00ffee] transition duration-300 ease-in-out"
          onClick={() => setMenuOpen(false)}
        >
          Education
        </a>
        <a
          href="#services"
          className="text-[2rem] text-white font-medium border-b-[2px] border-transparent md:ml-16 hover:text-[#00ffee] hover:border-[#00ffee] transition duration-300 ease-in-out"
          onClick={() => setMenuOpen(false)}
        >
          Services
        </a>
        <a
          href="#testimonial"
          className="text-[2rem] text-white font-medium border-b-[2px] border-transparent md:ml-16 hover:text-[#00ffee] hover:border-[#00ffee] transition duration-300 ease-in-out"
          onClick={() => setMenuOpen(false)}
        >
          Testimonials
        </a>
        <a
          href="#contact"
          className="text-[2rem] text-white font-medium border-b-[2px] border-transparent md:ml-16 hover:text-[#00ffee] hover:border-[#00ffee] transition duration-300 ease-in-out"
          onClick={() => setMenuOpen(false)}
        >
          Contact
        </a>
      </nav>

      {/* Background overlay when menu is open */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[40] md:hidden animate-fadeIn"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}
    </header>
  );
};

export default Header;                                        