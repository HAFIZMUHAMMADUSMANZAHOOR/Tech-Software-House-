import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Navbar from "./component/Navbar";
import Hero from "./component/Hero";
import About from "./component/About";
import Process from "./component/Process";
import Services from "./component/Services";
import Testimonials from "./component/Testimonials";
import Contact from "./component/Contact";
import Footer from "./component/Footer";
import Faculty from "./component/Faculty";
import FAQSection from "./component/FAQSection";
import Portfillo from "./component/Portfillo";

function App() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <>
      <Navbar />
      <main className="bg-gray-50 text-gray-800">
        {/* 🏠 Home Section */}
        <section id="home" data-aos="fade-up">
          <Hero />
          <Process />

        </section>

        {/* ℹ️ About Section */}
        <section id="about" data-aos="fade-up">
          <About />
        </section>

        {/* 💼 Services Section */}
        <section id="services" data-aos="fade-up">
          <Services />
        </section>

        {/* 📈 Our Progress Section */}
        <section id="our-progress" data-aos="fade-up">
          <Faculty />
        </section>

        {/* 💬 Testimonials Section */}
        <section id="testimonials" data-aos="fade-up">
          <Testimonials />
          <Portfillo/>
          <FAQSection />
        </section>

        {/* 📞 Contact Section */}
        <section id="contact" data-aos="fade-up">
          <Contact />
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
