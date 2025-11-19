import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "boxicons/css/boxicons.min.css";

const Testimonial = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const testimonialsData = [
    {
      name: "John Doe",
      position: "Frontend Developer at DEV Corp",
      message:
        "Zohaib is an outstanding developer! His code is clean, efficient, and he always delivers on time. His attention to detail is remarkable.",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Jane Smith",
      position: "Project Manager at TECH SOFT Ltd",
      message:
        "Working with Zohaib was amazing. He brings creativity and technical expertise to every project. Truly a pleasure to collaborate with!",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Michael Brown",
      position: "Software Engineer at Tech Solutions",
      message:
        "Highly recommend Zohaib for any web development project. His ability to solve complex problems efficiently is unmatched.",
      avatar: "https://randomuser.me/api/portraits/men/56.jpg",
    },
  ];

  return (
    <section
      id="testimonial"
      className="bg-gradient-to-br from-[#020617] to-[#001a1a] text-white py-28 px-[8%] md:px-[12%]"
    >
      {/* Section Title */}
      <h2
        className="text-5xl sm:text-6xl font-bold text-center mb-20 text-white drop-shadow-[0_0_30px_#00ffee]"
        style={{ fontFamily: '"Baloo Bhaijaan 2", sans-serif' }}
        data-aos="fade-down"
      >
        What People <span className="text-[#00ffee]">Say</span>
      </h2>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {testimonialsData.map((testimonial, index) => (
          <div
            key={index}
            className="group relative bg-black/20 backdrop-blur-lg border border-[#00ffee]/40 rounded-3xl p-8 flex flex-col gap-5 shadow-[0_0_25px_#00ffee] transition-all duration-500 hover:shadow-[0_0_50px_#00ffee] hover:-translate-y-2 hover:scale-105 overflow-hidden"
            data-aos="fade-up"
          >
            {/* Glowing overlay effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#00ffee]/10 to-[#00ffee]/20 opacity-0 group-hover:opacity-50 transition duration-500 rounded-3xl pointer-events-none"></div>

            <div className="flex items-center gap-4 relative z-10">
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-[#00ffee] shadow-[0_0_15px_#00ffee]"
              />
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#00ffee]">
                  {testimonial.name}
                </h3>
                <p className="text-white/80 text-sm sm:text-base">{testimonial.position}</p>
              </div>
            </div>
            <p className="text-white/80 leading-relaxed relative z-10">{testimonial.message}</p>

            {/* Quote Icon */}
            <i className="bx bxs-quote-left text-[#00ffee] text-4xl absolute top-4 right-4 opacity-20"></i>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonial;
