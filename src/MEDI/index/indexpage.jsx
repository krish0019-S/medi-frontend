import React from "react";
import medi from "/medi-logo.png";
import { useNavigate } from "react-router";
import { useState } from "react";

const IndexPage = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const doNavigate3 = (what) => {
    navigate("/" + what);
  };

  return (
    <div className="bg-blue-50 text-gray-800 font-sans tracking-wide">
      {/* Navbar */}
     <nav className="bg-white/90 backdrop-blur-md shadow sticky top-0 z-50 transition duration-300 px-6 py-4">
  <div className="flex items-center justify-between">
    {/* Logo & Title */}
    <div className="flex items-center gap-3">
      <img
        src={medi}
        alt="Logo"
        className="w-10 h-10 rounded-full shadow-md hover:shadow-xl transition duration-300"
      />
      <h1 className="text-2xl font-extrabold text-sky-700 tracking-wide drop-shadow-sm">
        Medi Linker
      </h1>
    </div>

    {/* Hamburger Button */}
    <div className="md:hidden">
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="text-sky-700 focus:outline-none"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          {menuOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>
    </div>

    {/* Desktop Menu */}
    <div className="hidden md:flex items-center gap-4">
      <a href="#" className="text-gray-700 font-medium hover:text-sky-600 transition">
        Home
      </a>
      <a href="#" className="text-gray-700 font-medium hover:text-sky-600 transition">
        About
      </a>
      <button
        onClick={() => doNavigate3("Login")}
        className="px-4 py-2 rounded-full bg-sky-600 text-white font-semibold hover:bg-sky-700 transition"
      >
        Login
      </button>
      <button
        onClick={() => doNavigate3("Signup")}
        className="px-4 py-2 rounded-full bg-sky-600 text-white font-semibold hover:bg-blue-700 transition"
      >
        Signup
      </button>
    </div>
  </div>

  {/* Mobile Menu */}
  {menuOpen && (
    <div className="md:hidden mt-4 flex flex-col gap-3">
      <a href="#" className="text-gray-700 font-medium hover:text-sky-600">
        Home
      </a>
      <a href="#" className="text-gray-700 font-medium hover:text-sky-600">
        About
      </a>
      <button
        onClick={() => doNavigate3("Login")}
        className="px-4 py-2 rounded-full bg-sky-600 text-white font-semibold hover:bg-sky-700 transition"
      >
        Login
      </button>
      <button
        onClick={() => doNavigate3("Signup")}
        className="px-4 py-2 rounded-full bg-sky-600 text-white font-semibold hover:bg-blue-700 transition"
      >
        Signup
      </button>
    </div>
  )}
</nav>

      {/* Banner */}
       <section className="relative bg-gradient-to-r from-sky-100 via-white to-sky-100 py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-sky-100/40 to-white/40 pointer-events-none"></div>
      <div className="relative z-10 flex flex-col md:flex-row items-center max-w-6xl mx-auto px-6">
        {/* Left side: Image */}
        <div className="w-full md:w-1/3 mb-8 md:mb-0 flex justify-center">
          <img
            src={medi}
            alt="Medi Linker Logo"
            className="w-48 h-auto rounded-lg shadow-md"
          />
        </div>

        {/* Right side: Text */}
        <div className="w-full md:w-2/3 text-center md:text-left">
          <h2 className="text-5xl font-extrabold text-sky-800 drop-shadow-sm mb-4 animate-fade-in">
            Welcome to Medi Linker
          </h2>
          <p className="text-gray-700 max-w-xl mx-auto md:mx-0 text-lg leading-relaxed">
            Empowering lives through donor-driven medical care and innovations.
          </p>
        </div>
      </div>
    </section>
      {/* Why MedConnect */}
      <section className="py-16 px-6 bg-white">
        <h3 className="text-3xl font-bold text-center text-sky-700 mb-12 animate-fade-in-up">
          Why Medi Linker?
        </h3>
        <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3">
          {[
            {
              title: "Easy to Donate",
              desc: "Quickly upload medicine info and let nearby NGOs connect.",
            },
            {
              title: "Verified Recipients",
              desc: "We ensure donations go to registered organizations and those truly in need.",
            },
            {
              title: "Track Your Impact",
              desc: "See where your donation made a difference.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-6 bg-sky-50 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-1 transform transition-all duration-300"
            >
              <h4 className="text-xl font-semibold text-sky-700 mb-2">
                {item.title}
              </h4>
              <p className="text-gray-700">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Services */}
      <section className="py-16 px-6 bg-gradient-to-b from-white via-sky-50 to-white">
        <h3 className="text-3xl font-bold text-center text-sky-700 mb-12 animate-fade-in-up">
          Our Services
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {[
            {
              name: "Donation",
              img: "/medidon.webp",
              desc: "Give the gift of health. Learn more and make a difference.",
            },
            {
              name: "Matching",
              img: "/matching.webp",
              desc: "Support a healthier tomorrow. Learn more and join us.",
            },
            {
              name: "Medical Aid",
              img: "/avail-medi.png",
              desc: "Empowering care. Learn more and make an impact.",
            },
            {
              name: "Response",
              img: "/resp.png",
              desc: "Empowering care. Learn more and make an impact.",
            },
          ].map((service, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-md hover:shadow-2xl hover:scale-105 transform transition-all duration-300 overflow-hidden text-center"
            >
              <img
                src={service.img}
                alt={service.name}
                className="w-full h-36 object-cover rounded-t-2xl"
              />
              <div className="p-4">
                <h4 className="font-semibold text-sky-700 text-lg">
                  {service.name}
                </h4>
                <p className="text-sm text-gray-600 mt-2">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Developer Section */}
      <section className="bg-white py-16 px-6">
        <h3 className="text-3xl font-bold text-center text-sky-700 mb-12 animate-fade-in-up">
          Meet Our Team
        </h3>
        <div className="grid md:grid-cols-2 gap-10">
          {/* Developer */}
          <div className="flex flex-col items-center text-center group hover:scale-105 transform transition-all duration-300">
            <img
              src="IMG-20250101-WA0064.jpg"
              alt="Developer"
              className="rounded-full w-32 h-32 shadow-lg mb-4 border-4 border-sky-200 group-hover:shadow-sky-300 transition-all"
            />
            <h4 className="text-lg font-semibold text-sky-700">
              Krish Tanwar
            </h4>
            <p className="text-sm text-gray-600">Lead Developer</p>
          </div>

          {/* Mentor */}
          <div className="flex flex-col items-center text-center group hover:scale-105 transform transition-all duration-300">
            <img
              src="/rajesh-sir.jpg"
              alt="Mentor"
              className="rounded-full w-32 h-32 shadow-lg mb-4 border-4 border-sky-200 group-hover:shadow-sky-300 transition-all"
            />
            <h4 className="text-lg font-semibold text-sky-700">
              Rajesh K Bansal
            </h4>
            <p className="text-sm text-gray-600">Project Mentor</p>
            <p className="mt-2 text-gray-600">24 Years Experience</p>
            <p className="mt-2 text-gray-700 font-bold">Real Java Book Author</p>
          </div>
        </div>
      </section>

       <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center px-4">
        {/* Logo / Brand */}
        <div className="mb-4 md:mb-0">
          <h1 className="text-2xl font-bold">Medi Linker</h1>
          <p className="text-sm text-gray-400">Your health, our priority</p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col md:flex-row md:space-x-6">
          <a href="#">
              <button
        onClick={() => doNavigate3("Signup")}
        className="text-gray-300 hover:text-white mb-2 md:mb-0"
      ></button>
            Home
          </a>
          <a href="#" className="text-gray-300 hover:text-white mb-2 md:mb-0">
            About
          </a>
          <a href="#" className="text-gray-300 hover:text-white mb-2 md:mb-0">
            Services
          </a>
          <a href="#" className="text-gray-300 hover:text-white">Contact</a>
        </div>

        {/* Social Icons */}
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#" className="text-gray-400 hover:text-white">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="#" className="text-gray-400 hover:text-white">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="#" className="text-gray-400 hover:text-white">
            <i className="fab fa-instagram"></i>
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-sm text-gray-500 mt-6">
        © 2026 Medi. All rights reserved.
      </div>
    </footer>
    </div>
  );
};

export default IndexPage;
