import React from "react";
import "boxicons/css/boxicons.min.css";

const Footer = () => {
  const quickLinks = ["Home", "Education", "Services", "Testimonials", "Contact"];

  const socialLinks = [
    {
      icon: "bxl-linkedin",
      url: "https://www.linkedin.com/in/zohaib-khan-6117b92b2?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    },
    {
      icon: "bxl-github",
      url: "https://github.com/zohaibjadoon049",
    },
    {
      icon: "bxl-whatsapp",
      url: "https://wa.me/923035114090?text=Hi%20Zohaib!%20I%20saw%20your%20portfolio%20and%20want%20to%20discuss%20a%20project.",
    },
    {
      icon: "bxl-instagram",
      url: "#", // you can add later
    },
    {
      icon: "bxl-twitter",
      url: "#", // you can add later
    },
  ];

  return (
    <footer className="bg-gradient-to-t from-[#001a1a] to-[#020617] text-white py-20 px-[8%] md:px-[12%] relative overflow-hidden">
      {/* Top Footer */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
        {/* About */}
        <div className="flex flex-col gap-5">
          <h3 className="text-3xl sm:text-4xl font-bold text-[#00ffee] drop-shadow-[0_0_25px_#00ffee]">
            Zohaib Khan
          </h3>
          <p className="text-white/80 text-lg sm:text-xl leading-relaxed">
            Passionate software engineer specializing in frontend development. Creating responsive, beautiful, and high-performance web applications.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-5">
          <h3 className="text-2xl font-semibold text-[#00ffee]">Quick Links</h3>
          <ul className="flex flex-col gap-3 text-lg sm:text-xl">
            {quickLinks.map((link, index) => (
              <li key={index}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className="text-white/80 hover:text-[#00ffee] transition duration-300"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social & Contact */}
        <div className="flex flex-col gap-5">
          <h3 className="text-2xl font-semibold text-[#00ffee]">Follow Me</h3>
          <div className="flex gap-5 mt-3 flex-wrap">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full border-2 border-[#00ffee] flex justify-center items-center 
                           text-[#00ffee] text-2xl hover:scale-110 hover:shadow-[0_0_30px_#00ffee] transition duration-500"
              >
                <i className={`bx ${social.icon}`}></i>
              </a>
            ))}
          </div>
          <div className="mt-5 text-white/80 text-lg sm:text-xl flex flex-col gap-3">
            <p className="flex items-center gap-4">
              <i className="bx bxs-envelope text-[#00ffee] text-2xl"></i> zohaib.jadoon049@gmail.com
            </p>
            <p className="flex items-center gap-4">
              <i className="bx bxs-phone text-[#00ffee] text-2xl"></i> +92 303 5114090
            </p>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#00ffee]/30 my-10"></div>

      {/* Bottom Footer */}
      <div className="text-center text-white/70 text-lg sm:text-xl">
        &copy; {new Date().getFullYear()} Zohaib Khan. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
