import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "boxicons/css/boxicons.min.css";

const Contact = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [result, setResult] = useState(""); // To show API response

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("message", formData.message);
    data.append("access_key", "dd1093d6-cb6c-4e66-bd54-228eff4942e2");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });

      const resultData = await response.json();
      if (resultData.success) {
        setResult("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setResult("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setResult("An error occurred. Please try again later.");
    }
  };

  return (
    <section
      id="contact"
      className="bg-gradient-to-br from-[#020617] to-[#001a1a] text-white py-28 px-[8%] md:px-[12%]"
    >
      {/* Section Title */}
      <h2
        className="text-6xl sm:text-7xl font-bold text-center mb-16 text-white drop-shadow-[0_0_35px_#00ffee]"
        style={{ fontFamily: '"Baloo Bhaijaan 2", sans-serif' }}
        data-aos="fade-down"
      >
        Get in <span className="text-[#00ffee]">Touch</span>
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14">
        {/* Contact Info */}
        <div data-aos="fade-right" className="flex flex-col justify-center gap-8">
          <h3 className="text-3xl sm:text-4xl font-semibold text-[#00ffee]">
            Contact Information
          </h3>
          <p className="text-white/80 text-lg sm:text-xl leading-relaxed">
            Feel free to reach out for collaborations, projects, or just a friendly hello!
          </p>

          <div className="flex flex-col gap-4 text-white/90 text-lg sm:text-xl">
            <p className="flex items-center gap-4">
              <i className="bx bxs-envelope text-[#00ffee] text-3xl"></i>
              zohaib.jadoon049@gmail.com
            </p>
            <p className="flex items-center gap-4">
              <i className="bx bxs-phone text-[#00ffee] text-3xl"></i>
              +92 303 5114090
            </p>
            <p className="flex items-center gap-4">
              <i className="bx bxl-whatsapp text-[#00ffee] text-3xl"></i>
              <a
                href="https://wa.me/923035114090"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#00ffee] hover:underline transition"
              >
                Chat on WhatsApp
              </a>
            </p>
            <p className="flex items-center gap-4">
              <i className="bx bxs-map text-[#00ffee] text-3xl"></i>
              HMC Road, Taxila, Rawalpindi, Pakistan
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-6 mt-6">
            <a
              href="https://www.linkedin.com/in/zohaib-khan-6117b92b2?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 rounded-full border-2 border-[#00ffee] flex justify-center items-center text-[#00ffee] text-2xl hover:scale-110 hover:shadow-[0_0_25px_#00ffee] transition"
            >
              <i className="bx bxl-linkedin"></i>
            </a>

            <a
              href="https://github.com/zohaibjadoon049"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 rounded-full border-2 border-[#00ffee] flex justify-center items-center text-[#00ffee] text-2xl hover:scale-110 hover:shadow-[0_0_25px_#00ffee] transition"
            >
              <i className="bx bxl-github"></i>
            </a>

            <a
              href="#"
              className="w-14 h-14 rounded-full border-2 border-[#00ffee] flex justify-center items-center text-[#00ffee] text-2xl hover:scale-110 hover:shadow-[0_0_25px_#00ffee] transition"
            >
              <i className="bx bxl-instagram"></i>
            </a>

            <a
              href="#"
              className="w-14 h-14 rounded-full border-2 border-[#00ffee] flex justify-center items-center text-[#00ffee] text-2xl hover:scale-110 hover:shadow-[0_0_25px_#00ffee] transition"
            >
              <i className="bx bxl-twitter"></i>
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          data-aos="fade-left"
          className="bg-black/30 backdrop-blur-md border border-[#00ffee]/30 rounded-3xl p-10 flex flex-col gap-6 shadow-[0_0_30px_#00ffee]"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="p-5 rounded-xl bg-black/40 border border-[#00ffee]/30 text-white text-lg placeholder-white/70 focus:outline-none focus:border-[#00ffee] transition"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="p-5 rounded-xl bg-black/40 border border-[#00ffee]/30 text-white text-lg placeholder-white/70 focus:outline-none focus:border-[#00ffee] transition"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            rows="6"
            required
            className="p-5 rounded-xl bg-black/40 border border-[#00ffee]/30 text-white text-lg placeholder-white/70 focus:outline-none focus:border-[#00ffee] transition resize-none"
          ></textarea>

          <button
            type="submit"
            className="py-5 px-10 bg-[#00ffee] text-black font-semibold rounded-3xl border-2 border-transparent shadow-[0_0_25px_#00ffee] hover:scale-105 hover:shadow-[0_0_50px_#00ffee] transition text-lg sm:text-xl"
          >
            Send Message
          </button>

          {result && (
            <p className="mt-4 text-center text-lg sm:text-xl text-[#00ffee]">
              {result}
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
