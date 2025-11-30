import React, { useState } from "react";
import img1 from "../assets/Images/Fracture.jpeg"
import img2 from "../assets/Images/Fracture2.jpeg"



// If you prefer imports rather than static paths, import at top:
// import proj1 from "../assets/Images/portfolio/proj1.jpg";
// ... then use img: proj1 in the projects array below.

const projectsData = [
  {
    id: 1,
    title: "E-Commerce Platform",
    short: "Full-stack marketplace with payments & admin panel",
    description:
      "React frontend, Node.js/Express backend, MongoDB. Features: product management, cart, checkout, admin analytics.",
    tags: ["Web", "E-commerce"],
    images: [
      "/assets/Images/portfolio/proj1.jpg",
      "/assets/Images/portfolio/proj2.jpg",
    ],
  },
  {
    id: 2,
    title: "Bone Fracture Detection and Advsiry System",
    short: "  Deep Learning Model Traning  ",
    description:
      " fronted React js backend with Deep Learning  model to extract line items and totals, REST API for integrations.",
    tags: ["ML", "Automation"],
    images: [
      img1,
      img2,
    ],
  },
  {
    id: 3,
    title: "Corporate Website",
    short: "Brand site + CMS using WordPress",
    description:
      "Custom WordPress theme, SEO optimized, fast loading and mobile-friendly.",
    tags: ["WordPress", "Web"],
    images: ["/assets/Images/portfolio/proj5.jpg"],
  },
  {
    id: 4,
    title: "Marketing Dashboard",
    short: "Digital campaigns dashboard and reporting",
    description:
      "Dashboard with campaign KPIs, charts and CSV exports. Integrates social & ad platforms.",
    tags: ["Dashboard", "Digital Marketing"],
    images: ["/assets/Images/portfolio/proj6.jpg"],
  },
  // add more projects here
];

const ALL_TAG = "All";

const Portfolio = () => {
  const [activeTag, setActiveTag] = useState(ALL_TAG);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const tags = [
    ALL_TAG,
    ...Array.from(new Set(projectsData.flatMap((p) => p.tags))).sort(),
  ];

  const filtered = projectsData.filter((p) =>
    activeTag === ALL_TAG ? true : p.tags.includes(activeTag)
  );

  const openModal = (project, startIndex = 0) => {
    setActiveProject(project);
    setActiveImageIndex(startIndex);
    setModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setModalOpen(false);
    setActiveProject(null);
    setActiveImageIndex(0);
    document.body.style.overflow = "";
  };

  const prevImage = () => {
    if (!activeProject) return;
    setActiveImageIndex((i) =>
      i === 0 ? activeProject.images.length - 1 : i - 1
    );
  };
  const nextImage = () => {
    if (!activeProject) return;
    setActiveImageIndex((i) => (i + 1) % activeProject.images.length);
  };

  return (
    <section id="portfolio" className="py-20 bg-white text-[#082542]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold">
            Our <span className="text-[#D79F29]">Portfolio</span>
          </h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Selected work from our software house — web apps, ML projects,
            WordPress solutions and digital marketing dashboards.
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-3 flex-wrap mb-8">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setActiveTag(t)}
              className={`px-4 py-2 rounded-full border transition-all duration-200 text-sm font-medium ${
                t === activeTag
                  ? "bg-[#D79F29] text-white border-[#D79F29] shadow-md"
                  : "bg-white text-[#082542] border-gray-200 hover:bg-[#082542]/5"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <article
              key={p.id}
              className="bg-white border border-gray-100 rounded-2xl shadow-md hover:shadow-2xl transition-transform transform hover:-translate-y-1"
            >
              <div className="relative overflow-hidden rounded-t-2xl">
                <img
                  src={p.images[0]}
                  alt={p.title}
                  className="w-full h-44 object-cover"
                />
                {/* overlay */}
                <div className="absolute top-3 right-3 flex gap-2">
                  <button
                    onClick={() => openModal(p, 0)}
                    className="bg-white/90 text-[#082542] px-3 py-1 rounded-full text-sm font-medium shadow"
                    aria-label={`Open ${p.title}`}
                  >
                    View
                  </button>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{p.short}</p>

                <div className="flex items-center justify-between">
                  <div className="flex gap-2 flex-wrap">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2 py-1 rounded-md bg-[#082542]/5 text-[#082542]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => openModal(p, 0)}
                    className="bg-[#D79F29] text-white px-4 py-2 rounded-full text-sm font-medium shadow hover:opacity-95 transition"
                  >
                    Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal / Lightbox */}
      {modalOpen && activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl overflow-hidden">
            <div className="flex justify-between items-start p-4 border-b">
              <div>
                <h3 className="text-lg font-semibold text-[#082542]">
                  {activeProject.title}
                </h3>
                <p className="text-sm text-gray-600">{activeProject.short}</p>
              </div>
              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-800 px-3 py-1"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="p-6 flex flex-col md:flex-row gap-6">
              {/* Left: image area */}
              <div className="md:w-2/3">
                <div className="relative">
                  <img
                    src={activeProject.images[activeImageIndex]}
                    alt={`${activeProject.title} screenshot ${activeImageIndex + 1}`}
                    className="w-full h-80 object-cover rounded-lg"
                  />
                  {/* prev/next */}
                  {activeProject.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-2 shadow"
                        aria-label="Previous image"
                      >
                        ‹
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-2 shadow"
                        aria-label="Next image"
                      >
                        ›
                      </button>
                    </>
                  )}
                </div>

                {/* thumbnails */}
                <div className="flex gap-2 mt-3 overflow-x-auto">
                  {activeProject.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImageIndex(i)}
                      className={`w-20 h-12 rounded-md overflow-hidden border ${
                        i === activeImageIndex ? "border-[#D79F29]" : "border-gray-200"
                      }`}
                    >
                      <img src={img} alt={`thumb ${i + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Right: details */}
              <div className="md:w-1/3">
                <h4 className="font-semibold text-[#082542] mb-2">Project Details</h4>
                <p className="text-sm text-gray-700 mb-4">{activeProject.description}</p>

                <h5 className="text-sm font-medium text-gray-700 mb-2">Tags</h5>
                <div className="flex gap-2 flex-wrap mb-4">
                  {activeProject.tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 rounded bg-[#082542]/5 text-[#082542]">
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  onClick={() => {
                    closeModal();
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-block bg-[#D79F29] text-white px-4 py-2 rounded-full text-sm font-medium shadow"
                >
                  Hire Us
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
