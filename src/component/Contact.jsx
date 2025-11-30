import { useState } from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-[#FFFFFF]">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center mb-16 max-w-2xl mx-auto" data-aos="fade-up">
          {/* <h2 className="text-4xl font-bold text-[#D79F29] mb-4">
            Contact Hassan Tech School
          </h2> */}
          <h2 className="text-5xl font-bold mb-6   text-[#D79F29]">
          Contact <span className="text-[#082542]">Delta   of Technology </span>
        </h2>
          <p className="text-lg text-[#082542]">
            Get in touch with us — we’d love to hear from you!
          </p>
        </div>

        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto bg-[#F9FAFB] rounded-2xl shadow-xl p-8 border-t-8 border-[#082542]"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {/* Contact Form */}
          <form
            action="https://formsubmit.co/contact@hassantechschool.com"
            method="POST"
            className="contact-form space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div data-aos="fade-right" data-aos-delay="200">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D79F29] focus:border-[#082542] outline-none transition"
                  required
                />
              </div>
              <div data-aos="fade-left" data-aos-delay="200">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 border border-gray-300  focus:border-[#082542] outline-none transition"
                  required
                />
              </div>
            </div>

            <div data-aos="fade-up" data-aos-delay="300">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D79F29] focus:border-[#082542] outline-none transition"
                required
              ></textarea>
            </div>

            <div className="text-center" data-aos="fade-up" data-aos-delay="400">
              <button
                type="submit"
                className="bg-gradient-to-r from-[#D79F29] to-[#b5851f] text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                Send Message
              </button>
            </div>

            {/* Hidden FormSubmit options */}
            <input type="hidden" name="_captcha" value="false" />
            <input
              type="hidden"
              name="_next"
              value="https://hassantechschool.com/thank-you"
            />
          </form>

          {/* Contact Info + Map */}
          <div className="space-y-6" data-aos="fade-left" data-aos-delay="200">
            <div className="bg-[#082542] text-white p-6 rounded-xl shadow-lg">
              <h3 className="text-2xl font-semibold text-white mb-4">
                Contact Information
              </h3>
              <p className="text-gray-200 mb-2">
               <strong>Address:</strong> Burewala , Pakistan
              </p>
              <p className="text-gray-200 mb-2">
                📞 <strong>Phone:</strong> +92 309 0445194
              </p>
              <p className="text-gray-200">
                <strong>Email:</strong> usmanburewala6362@gmail,com
              </p>
            </div>

            <div className="rounded-xl overflow-hidden shadow-md border-2 border-[#082542]">
              <iframe
                title="Hassan Tech School Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3477.312214984697!2d71.6765795754763!3d29.383419048476057!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393b8b55b9b82a61%3A0x59b1b6b0f6e4a8a5!2sSadar%20Police%20Station%2C%20Bahawalpur%2C%20Pakistan!5e0!3m2!1sen!2s!4v1696698750374!5m2!1sen!2s"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
