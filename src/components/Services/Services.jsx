import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "boxicons/css/boxicons.min.css";
import "./Services.css";

const Services = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const servicesData = [
    {
      title: "Frontend Development",
      description:
        "Building responsive, interactive, and visually appealing user interfaces using React, TailwindCSS, and modern frontend technologies.",
      icon: "bxs-code-alt",
      position: "left",
    },
    {
      title: "UI / UX Design",
      description:
        "Designing user-centered interfaces with attention to accessibility, usability, and seamless user experience.",
      icon: "bxs-paint",
      position: "middle",
    },
    {
      title: "Web Application Development",
      description:
        "Developing full-stack web applications with React, Node.js, and Express, integrating APIs and databases efficiently.",
      icon: "bxs-server",
      position: "right",
    },
    {
      title: "Software Testing",
      description:
        "Performing manual and automated testing to ensure high-quality, bug-free applications.",
      icon: "bxs-check-shield",
      position: "left",
    },
    {
      title: "Performance Optimization",
      description:
        "Improving website speed, responsiveness, and SEO for better user engagement and search visibility.",
      icon: "bxs-rocket",
      position: "middle",
    },
    {
      title: "Technical Consultation",
      description:
        "Providing expert advice and solutions for software architecture, development strategy, and technology selection.",
      icon: "bxs-brain",
      position: "right",
    },
  ];

  return (
    <section
      id="services"
      className="bg-gradient-to-br from-[#020617] to-[#001a1a] text-white py-24 px-[8%] md:px-[12%]"
    >
      <h2
        className="text-5xl sm:text-6xl font-bold text-center mb-16 text-white drop-shadow-[0_0_25px_#00ffee]"
        style={{ fontFamily: '"Baloo Bhaijaan 2", sans-serif' }}
        data-aos="fade-down"
      >
        My <span className="text-[#00ffee]">Services</span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {servicesData.map((service, index) => (
          <div
            key={index}
            className={`service-card bg-black/30 backdrop-blur-md border border-[#00ffee]/30 rounded-2xl p-8 flex flex-col items-start gap-4 shadow-[0_0_20px_#00ffee] 
            ${service.position === "left" ? "left-card" : ""}
            ${service.position === "middle" ? "middle-card" : ""}
            ${service.position === "right" ? "right-card" : ""}`}
            data-aos="fade-up"
          >
            <i
              className={`bx ${service.icon} text-5xl text-[#00ffee] drop-shadow-[0_0_15px_#00ffee]`}
            ></i>
            <h3 className="text-2xl sm:text-3xl font-semibold text-[#00ffee]">
              {service.title}
            </h3>
            <p className="text-white/80 leading-relaxed">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
