import React, { useState, useEffect } from "react";
import video1 from "../assets/Images/video1.mp4";

const Hero = () => {
  const words = ["Powering digital dreams"];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    if (index === words.length) return;

    // Typing speed
    const speed = deleting ? 100 : 200;

    const timeout = setTimeout(() => {
      setSubIndex((prev) =>
        deleting ? prev - 1 : prev + 1
      );

      // Word complete
      if (!deleting && subIndex === words[index].length) {
        setTimeout(() => setDeleting(true), 1000);
      }
      // Word deleted
      else if (deleting && subIndex === 0) {
        setDeleting(false);
        setIndex((prev) => (prev + 1) % words.length);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index, words]);

  useEffect(() => {
    const blinkInterval = setInterval(() => setBlink((v) => !v), 500);
    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <section id="hero" className="relative text-white  pt-40 pb-20 overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop  
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src={video1} type="video/mp4"/>
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-[#082542] opacity-65"></div>
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <h1
            className="text-5xl md:text-6xl font-bold mb-8 leading-tight text-white"
            style={{ textShadow: "2px 2px 8px #D79F29" }}
          >
            Delta  Institute of Technology
          </h1>

          {/* Typing Animation */}
          <h2 className="text-3xl font-semibold text-white h-30 mb-10">
            {`${words[index].substring(0, subIndex)}${blink ? "|" : " "}`}
          </h2>  

          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-20">
            <a
              href="#contact"
              className="glass-button border-[#082542] text-white px-8 py-4 font-semibold text-lg transition-all duration-300"
            >
              Get Started
            </a>
            <a
              href="#services"
              className="glass-button text-white px-8 py-4 font-semibold text-lg transition-all duration-300"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
