import { useState, useEffect } from "react";
import img1 from "../assets/Images/logo.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem("theme") === "dark");
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.getElementById("hero");
      if (heroSection) {
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        const scrollPosition = window.scrollY + 80;
        setIsScrolledPastHero(scrollPosition > heroBottom);
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    localStorage.setItem("theme", !isDarkMode ? "dark" : "light");
  };

  useEffect(() => {
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };
    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.5,
      rootMargin: "-80px 0px 0px 0px",
    });
    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  const navItems = ["Home", "Services", "Portfillo", "Testimonials", "About", "Contact"];

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-700 py-4 ${
        isScrolledPastHero ? "navbar-scrolled" : ""
      }`}
    >
      <div className="container mx-auto px-4 relative flex justify-between items-center">
        {/* 🌗 Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="theme-toggle-glass absolute right-4 text-2xl cursor-pointer transition-opacity"
          style={{ top: "50%", transform: "translateY(-50%)" }}
          aria-label="Toggle Theme"
        >
          {isDarkMode ? "🌞" : "🌓"}
        </button>

        {/* 🧊 Navbar Glass Section */}
        <div className="navbar-glass mx-auto flex items-center gap-8">
          <div className="flex items-center gap-4">
            <a href="#" className="text-white px-3 py-1 rounded-md font-bold text-xl relative">
              <img src={img1} alt="Logo" className="h-11 w-auto" />
            </a>
          </div>

          {/* 🌐 Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 ml-12">
            <ul className="flex gap-8 list-none relative">
              {navItems.map((item) => (
                <li key={item} className="relative group">
                  <a
                    href={`#${item.toLowerCase().replace(" ", "-")}`}
                    onClick={(e) => handleNavClick(e, item.toLowerCase().replace(" ", "-"))}
                    className={`font-medium text-base relative transition-all duration-300 py-2 ${
                      activeSection === item.toLowerCase().replace(" ", "-")
                        ? "font-semibold"
                        : ""
                    }`}
                  >
                    {item}
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${
                        isDarkMode
                          ? "from-blue-400 to-blue-600"
                          : "from-blue-600 to-blue-800"
                      } transition-all duration-300 ${
                        activeSection === item.toLowerCase().replace(" ", "-")
                          ? "w-full"
                          : "w-0"
                      }`}
                    ></span>
                  </a>

                  {/* 📸 About Dropdown (Images) */}
                  {item === "About" && (
                    <div className="absolute left-0 top-full mt-4 hidden group-hover:grid grid-cols-3 gap-4 p-4 bg-white/90 dark:bg-gray-800 backdrop-blur-lg shadow-lg rounded-2xl w-[500px] z-50">
                      <img src={img1} alt="Office 1" className="rounded-xl h-48 w-full object-cover" />
                      <img src={img1} alt="Office 2" className="rounded-xl h-48 w-full object-cover" />
                      <img src={img1} alt="Team" className="rounded-xl h-48 w-full object-cover" />
                    </div>
                  )}

                  {/* 🧩 Services Dropdown (Boxes) */}
                  {item === "Services" && (
                    <div className="absolute left-0 top-full mt-4 hidden group-hover:grid grid-cols-2 gap-6 p-6 bg-white/95 dark:bg-gray-800 backdrop-blur-lg shadow-lg rounded-2xl w-[600px] z-50">
                      <div className="p-4 rounded-xl hover:bg-blue-50 dark:hover:bg-gray-700 transition-all">
                        <h4 className="font-semibold text-[#082542] dark:text-white text-lg">Web Development</h4>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                          Modern and responsive websites using React & Node.js
                        </p>
                      </div>
                      <div className="p-4 rounded-xl hover:bg-blue-50 dark:hover:bg-gray-700 transition-all">
                        <h4 className="font-semibold text-[#082542] dark:text-white text-lg">Machine Learning</h4>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                          AI models for prediction, analysis and automation
                        </p>
                      </div>
                      <div className="p-4 rounded-xl hover:bg-blue-50 dark:hover:bg-gray-700 transition-all">
                        <h4 className="font-semibold text-[#082542] dark:text-white text-lg">WordPress</h4>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                          Custom SEO-friendly WordPress solutions
                        </p>
                      </div>
                      <div className="p-4 rounded-xl hover:bg-blue-50 dark:hover:bg-gray-700 transition-all">
                        <h4 className="font-semibold text-[#082542] dark:text-white text-lg">Digital Marketing</h4>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                          Grow your brand with SEO and targeted campaigns
                        </p>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            {/* Buttons */}
            <div className="flex gap-4 items-center">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="font-medium transition-all duration-300 bg-[#D79F29] hover:bg-[#b7861f] text-white px-5 py-2 rounded-full shadow-md hover:shadow-lg"
              >
                Get Started
              </a>
              <a
                href="#services"
                onClick={(e) => handleNavClick(e, "services")}
                className="glass-button font-medium transition-all duration-300 text-gray-900 dark:text-white"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>

        {/* 📱 Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`md:hidden ${isDarkMode ? "text-white" : "text-blue-900"} text-2xl`}
        >
          ☰
        </button>
      </div>

      {/* 📱 Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className={`md:hidden navbar-glass mt-4 mx-4`}>
          <div className="navbar-links">
            <ul className="flex flex-col gap-4 list-none">
              {navItems.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(" ", "-")}`}
                    onClick={(e) => handleNavClick(e, item.toLowerCase().replace(" ", "-"))}
                    className={`font-medium text-base block py-2 ${
                      activeSection === item.toLowerCase().replace(" ", "-")
                        ? "font-semibold"
                        : ""
                    }`}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4 mt-4">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="primary-glass-button font-medium text-center transition-all duration-300"
            >
              Get Started
            </a>
            <a
              href="#services"
              onClick={(e) => handleNavClick(e, "services")}
              className="glass-button font-medium text-center transition-all duration-300 text-gray-900 dark:text-white"
            >
              Learn More
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
