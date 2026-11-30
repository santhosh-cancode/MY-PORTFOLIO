import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IconExternalLink, IconChevronLeft, IconChevronRight } from './Icons';

// The 7 authentic certificates
const certificates = [
  {
    id: 1,
    title: "Software Development & UI Design Internship (ZENO)",
    file: "/certificates/Internship Completion Certificate.png"
  },
  {
    id: 2,
    title: "Basics of Python (UniAthena & Cambridge CIQ)",
    file: "/certificates/Santhosh_CR641_certificate_digital.png"
  },
  {
    id: 3,
    title: "Prompt Engineering 101 (KodeKloud)",
    file: "/certificates/prompt_Engineering(1)_digital.png"
  },
  {
    id: 4,
    title: "AWS Basics (KodeKloud)",
    file: "/certificates/AWS_BASIC_digital.png"
  },
  {
    id: 5,
    title: "Linux for Absolute Beginners (KodeKloud)",
    file: "/certificates/Linux_for_Absolute_Beginners_digital.png"
  },
  {
    id: 6,
    title: "UI / UX for Beginners (Great Learning)",
    file: "/certificates/S_Santhosh-1_digital.png"
  },
  {
    id: 7,
    title: "Programming Basics (Great Learning)",
    file: "/certificates/S_Santhosh-2_digital.png"
  }
];

// Single list of authentic certificates (no duplicates)
const carouselItems = certificates;

// Pure Image Card with 3D Parallax Tilt
const ParallaxCard = ({ cert, onSelect }) => {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotX = ((y - centerY) / centerY) * -10;
    const rotY = ((x - centerX) / centerX) * 10;

    setRotateX(rotX);
    setRotateY(rotY);
    setGlarePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.25
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <motion.div
      ref={cardRef}
      className="carousel-cert-card"
      onClick={() => onSelect(cert)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX,
        rotateY,
        transformPerspective: 1000
      }}
      transition={{ type: "spring", stiffness: 320, damping: 25 }}
      whileHover={{ scale: 1.03 }}
      tabIndex="0"
      aria-label={`View ${cert.title}`}
    >
      {/* Glare Sheen Layer */}
      <div
        className="carousel-cert-glare"
        style={{
          background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.7) 0%, transparent 60%)`,
          opacity: glarePos.opacity
        }}
      />

      {/* Certificate Image */}
      <img
        src={cert.file}
        alt={cert.title}
        className="carousel-cert-img"
        loading="lazy"
        draggable="false"
      />

      {/* Hover Overlay */}
      <div className="carousel-cert-overlay">
        <span className="overlay-cert-title">{cert.title}</span>
        <span className="overlay-cert-btn">
          <span>Click to Open</span>
          <IconExternalLink size={14} />
        </span>
      </div>
    </motion.div>
  );
};

const Certificates = () => {
  const scrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);

  // Smooth horizontal movement with pause on hover
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let animId;
    let lastTime = performance.now();

    const step = (time) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;

      if (!isPaused && el) {
        // Continuous scroll speed
        el.scrollLeft += delta * 35;

        // When reaching end of scroll, wrap back to start
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll > 10 && el.scrollLeft >= maxScroll - 1) {
          el.scrollLeft = 0;
        }
      }

      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [isPaused]);

  // Left & Right manual navigation buttons
  const handleScroll = (direction) => {
    if (!scrollRef.current) return;
    const scrollAmount = 400;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  // Lightbox navigation
  const openModal = (cert) => {
    const idx = certificates.findIndex((c) => c.id === cert.id);
    setSelectedIndex(idx !== -1 ? idx : 0);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev > 0 ? prev - 1 : certificates.length - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev < certificates.length - 1 ? prev + 1 : 0));
  };

  const activeCert = selectedIndex !== null ? certificates[selectedIndex] : null;

  return (
    <section className="certificates-section" id="certificates">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-subtitle">Credentials</span>
          <h2>Certificates</h2>
          <div className="underline"></div>
        </motion.div>

        {/* Parallax Moving Slider Wrapper */}
        <div
          className="carousel-main-container"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Left Arrow Button */}
          <button
            onClick={() => handleScroll('left')}
            className="carousel-nav-btn btn-prev"
            aria-label="Scroll left"
            title="Scroll left"
          >
            <IconChevronLeft size={22} />
          </button>

          {/* Scrolling Track */}
          <div className="carousel-scroll-track" ref={scrollRef}>
            {carouselItems.map((cert) => (
              <ParallaxCard
                key={cert.id}
                cert={cert}
                onSelect={openModal}
              />
            ))}
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={() => handleScroll('right')}
            className="carousel-nav-btn btn-next"
            aria-label="Scroll right"
            title="Scroll right"
          >
            <IconChevronRight size={22} />
          </button>
        </div>
      </div>

      {/* Lightbox Modal with Next / Prev support */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            className="cert-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              className="cert-lightbox-container"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="cert-lightbox-header">
                <span className="cert-lightbox-title">{activeCert.title}</span>
                <button
                  className="cert-lightbox-close"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>

              <div className="cert-lightbox-image-wrap">
                {/* Modal Previous Button */}
                <button
                  onClick={handlePrev}
                  className="modal-arrow-btn modal-prev"
                  aria-label="Previous certificate"
                  title="Previous"
                >
                  <IconChevronLeft size={24} />
                </button>

                <img
                  src={activeCert.file}
                  alt={activeCert.title}
                  className="cert-lightbox-img"
                />

                {/* Modal Next Button */}
                <button
                  onClick={handleNext}
                  className="modal-arrow-btn modal-next"
                  aria-label="Next certificate"
                  title="Next"
                >
                  <IconChevronRight size={24} />
                </button>
              </div>

              <div className="cert-lightbox-footer">
                <span className="modal-counter">
                  {selectedIndex + 1} / {certificates.length}
                </span>
                <a
                  href={activeCert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-lightbox-open"
                >
                  <span>Open Full Image</span>
                  <IconExternalLink size={15} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
