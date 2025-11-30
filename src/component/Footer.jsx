import { FaFacebook, FaLinkedin, FaGithub, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import { SiFiverr, SiUpwork } from 'react-icons/si';
import img1 from "../assets/Images/logo.png";

const Footer = () => {
  return (
    <footer className="bg-[#082542] text-white font-[Poppins] pt-16 pb-8">
      <div className="container mx-auto px-6">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Institute Info */}
          <div data-aos="fade-right" data-aos-delay="100">
            <div className="flex items-center mb-5">
              <img src={img1} alt="Institute Logo" className="h-11 w-auto mr-3" />
              <h2 className="text-2xl font-bold text-[#D79F29]">
                Delta  institute  of Technology
              </h2>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Premier IT education institute providing cutting-edge technology courses and certifications.
            </p>
            <div className="flex gap-4">
              {[FaFacebook, FaLinkedin, SiFiverr, SiUpwork, FaGithub].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="bg-[#D79F29]/20 hover:bg-[#D79F29]/40 p-3 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <Icon className="text-white text-lg" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div data-aos="fade-up" data-aos-delay="200">
            <h3 className="text-xl font-semibold mb-6 pb-2 border-b border-[#D79F29]/40 text-[#D79F29]">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'Services', 'About', 'Faculty', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-300 hover:text-[#D79F29] transition-all duration-300 hover:translate-x-1"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div data-aos="fade-up" data-aos-delay="300">
            <h3 className="text-xl font-semibold mb-6 pb-2 border-b border-[#D79F29]/40 text-[#D79F29]">Our Courses</h3>
            <ul className="space-y-3">
              {['AI & Machine Learning', 'Web Development', 'Digital Marketing'].map((course) => (
                <li key={course}>
                  <a
                    href="#courses"
                    className="text-gray-300 hover:text-[#D79F29] transition-all duration-300 hover:translate-x-1"
                  >
                    {course}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div data-aos="fade-left" data-aos-delay="400">
            <h3 className="text-xl font-semibold mb-6 pb-2 border-b border-[#D79F29]/40 text-[#D79F29]">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FaMapMarkerAlt className="mt-1 mr-3 text-[#D79F29]" />
                <span className="text-gray-300">Burewala</span>
              </li>
              <li className="flex items-center">
                <FaPhone className="mr-3 text-[#D79F29]" />
                <span className="text-gray-300">0309-0445194</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="mr-3 text-[#D79F29]" />
                <span className="text-gray-300">usmanburewala6362@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="pt-8 border-t border-[#D79F29]/30 flex flex-col md:flex-row justify-between items-center"
          data-aos="fade-up"
          data-aos-delay="500"
        >
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Delta  Institute. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-gray-300 hover:text-[#D79F29] text-sm transition-all duration-300 hover:underline"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
