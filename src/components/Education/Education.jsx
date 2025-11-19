import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "boxicons/css/boxicons.min.css";
import "./Education.css"; //  Import the CSS file

const Education = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const [rotatedBlocks, setRotatedBlocks] = useState({});

  const handleHover = (index) => {
    if (!rotatedBlocks[index]) {
      setRotatedBlocks((prev) => ({ ...prev, [index]: true }));
    }
  };

  const educationData = [
    {
      title: "BS Software Engineering",
      institute: "Sir Syed CASE University, Islamabad",
      year: "2021 – 2025",
      description:
        "Completed advanced coursework in software engineering, full-stack web development, and software testing. Developed multiple real-world projects using React and Node.js.",
      icon: "bxs-graduation",
    },
    {
      title: "Intermediate in FSC Pre-Engineering",
      institute: "Sir Syed College Campus 2, Wah Cantt",
      year: "2019 – 2021",
      description:
        "Built a strong foundation in computer science and mathematics, developing early problem-solving and programming skills.",
      icon: "bxs-school",
    },
    {
      title: "Matriculation (Science)",
      institute: "F.G. Model High School, Wah Cantt",
      year: "2017 – 2019",
      description:
        "Studied core science subjects and discovered my interest in technology and software systems.",
      icon: "bxs-book",
    },
  ];

  return (
    <section
      id="education"
      className="bg-gradient-to-br from-[#020617] to-[#001a1a] text-white py-24 px-[8%] md:px-[12%] relative overflow-hidden"
    >
      <h2
        className="text-5xl sm:text-6xl font-bold text-center mb-16 text-white drop-shadow-[0_0_25px_#00ffee]"
        style={{ fontFamily: '"Baloo Bhaijaan 2", sans-serif' }}
        data-aos="fade-down"
      >
        My <span className="text-[#00ffee]">Education</span>
      </h2>

      <div className="relative max-w-4xl mx-auto before:content-[''] before:absolute before:top-0 before:bottom-0 before:left-1/2 before:w-[4px] before:bg-[#00ffee] before:rounded-full before:shadow-[0_0_25px_#00ffee]">
        {educationData.map((item, index) => (
          <div
            key={index}
            className={`relative flex flex-col md:flex-row items-center md:items-start mb-16 ${
              index % 2 === 0 ? "md:flex-row-reverse" : ""
            }`}
            data-aos="fade-up"
          >
            <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-[#00ffee] rounded-full shadow-[0_0_25px_#00ffee]" />

            <div
              onMouseEnter={() => handleHover(index)}
              className={`education-card md:w-[45%] p-8 ${
                index % 2 === 0 ? "md:ml-auto" : "md:mr-auto"
              } ${rotatedBlocks[index] ? "rotate-once" : ""}`}
            >
              <div className="flex items-center gap-3 mb-4">
                <i className={`bx ${item.icon} text-4xl education-icon`}></i>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#00ffee]">
                  {item.title}
                </h3>
              </div>

              <p className="text-lg text-white/90 font-medium">
                {item.institute}
              </p>
              <p className="text-[#00ffee] text-base opacity-80 my-2 font-semibold">
                {item.year}
              </p>
              <p className="text-white/80 leading-relaxed text-base">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
