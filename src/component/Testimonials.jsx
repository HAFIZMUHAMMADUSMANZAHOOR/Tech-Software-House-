import { useState, useEffect } from "react";
import img1 from "../assets/Images/istpic.jpg"
import img3 from "../assets/Images/ali.jpg"
import img2 from "../assets/Images/2ndpic.jpg"




const Testimonials = () => {
  const testimonials = [
    {
      content:
        "Learning at Delta  Tech School completely changed my perspective on programming. The mentors made AI and web development simple and exciting!",
      author: "Ayesha Khan",
      position: "Student, BS Software Engineering",
      image: img1,
    },
    {
      content:
        "Thanks to Delta  Tech School, I built my first full-stack project using React and Python. The guidance and support were exceptional!",
      author: "Ali Raza",
      position: "Student, BS Computer Science",
       image: img3,
    },
    {
      content:
        "I joined Delta  Tech School to learn AI and ended up developing my own mini machine learning model. The experience was amazing!",
      author: "Hina Tariq",
      position: "Student, BS Data Science",
       image: img2,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-[#F9FAFB]">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        {/* LEFT SIDE */}
        <div data-aos="fade-right">
          <p className=" font-semibold uppercase tracking-wide mb-3">
            Testimonial
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#082542] mb-6 leading-tight">
            What Say <span className="text-[#D79F29]">Our Clients!</span>
          </h2>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            See what our students say about their experience with{" "}
            <span className="font-semibold text-[#082542]">
              Hassan Tech School
            </span>
            . Their learning journey, success stories, and growth inspire us
            every day!
          </p>
          <button className="bg-[#D79F29] text-white px-6 py-3 rounded-full font-medium hover:bg-[#082542] transition-all duration-300">
            Read More
          </button>
        </div>

        {/* RIGHT SIDE - SLIDER */}
        <div
          className="relative bg-white p-10 rounded-2xl shadow-xl border-t-8 border-[#082542] transition-all duration-500"
          data-aos="fade-left"
        >
          <div className="absolute top-8 left-8  text-4xl font-serif">
            “
          </div>

          <p className="text-gray-700 text-lg italic leading-relaxed mb-8">
            {testimonials[currentIndex].content}
          </p>

          <div className="flex items-center gap-4">
            <img
              src={testimonials[currentIndex].image}
              alt={testimonials[currentIndex].author}
              className="w-16 h-16 rounded-full border-4 bg-[#082542] object-cover"
            />
            <div>
              <h4 className="font-semibold text-[#082542] text-lg">
                {testimonials[currentIndex].author}
              </h4>
              <p className="text-gray-600 text-sm">
                {testimonials[currentIndex].position}
              </p>
            </div>
          </div>

          {/* Slider Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevSlide}
              className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 hover:bg-[#D79F29] hover:text-white transition-all duration-300"
            >
              ‹
            </button>
            <button
              onClick={nextSlide}
              className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 hover:bg-[#D79F29] hover:text-white transition-all duration-300"
            >
              ›
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-4">
            {testimonials.map((_, i) => (
              <span
                key={i}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  i === currentIndex ? "bg-[#00A884]" : "bg-gray-300"
                }`}
              ></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
