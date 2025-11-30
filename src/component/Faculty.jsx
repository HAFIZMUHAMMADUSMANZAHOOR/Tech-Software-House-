import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import mlTeacher from "../assets/Images/usman.jpg";
import dmTeacher from "../assets/Images/usman.jpg";
import webTeacher from "../assets/Images/usman.jpg";
import aiTeacher from "../assets/Images/usman.jpg";
import seoTeacher from "../assets/Images/usman.jpg";

const Faculty = () => {
  const teachers = [
    {
      name: "Usman",
      role: "Machine Learning Instructor",
      img: mlTeacher,
      description:
        "Expert in Artificial Intelligence and Deep Learning with over 8 years of teaching and research experience in applied AI.",
    },
    {
      name: "Hafiz Muhammad Usman Zahoor",
      role: "WordPress Expert",
      img: dmTeacher,
      description:
        "Specialist in SEO, SEM, and Social Media Marketing with a focus on real-world business growth strategies.",
    },
    {
      name: "Usman",
      role: "Web Development Instructor",
      img: webTeacher,
      description:
        "Full Stack Web Developer with a passion for teaching modern web technologies including React, Node.js, and MongoDB.",
    },
    {
      name: "Ahsan Ali",
      role: "AI Researcher",
      img: aiTeacher,
      description:
        "Researcher in Natural Language Processing and Computer Vision with multiple published works in top-tier journals.",
    },
    {
      name: "Sara Khan",
      role: "SEO and Digital Marketing Trainer",
      img: seoTeacher,
      description:
        "Digital Marketing professional specializing in organic growth, paid campaigns, and content strategy.",
    },
  ];

  return (
    <section id="faculty" className="py-20 bg-gradient-to-b from-[#F9FAFB]   to-[#EEF2F6]">
      <div className="container mx-auto px-6 text-center">
        <h2
          className="text-4xl md:text-5xl font-bold text-[#082542] mb-12"
          data-aos="fade-up"
        >
          Meet Our <span className="text-[#D79F29]">Expert Faculty</span>
        </h2>

        {/* ✨ Swiper Slider */}
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={50}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop
          className="max-w-3xl mx-auto"
        >
          {teachers.map((teacher, index) => (
            <SwiperSlide key={index}>
              <div
                className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 p-10  border-[#082542] "
                data-aos="fade-up"
                data-aos-delay={100 * index}
              >
                <div className="w-40 h-40 mx-auto mb-6 relative group">
                  <img
                    src={teacher.img}
                    alt={teacher.name}
                    className="w-full h-full object-cover rounded-full border-4 border-[#082542]shadow-md transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 rounded-full bg-[#D79F29]/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <h3 className="text-2xl font-semibold text-[#082542] mb-1">
                  {teacher.name}
                </h3>
                <p className="text-[#D79F29] font-medium mb-3 italic">
                  {teacher.role}
                </p>
                <p className="text-gray-600 text-base leading-relaxed max-w-lg mx-auto">
                  {teacher.description}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Faculty;
