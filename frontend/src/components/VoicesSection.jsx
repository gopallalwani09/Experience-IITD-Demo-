import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TbChevronLeft, TbChevronRight } from 'react-icons/tb';

// Helper function to extract YouTube video ID  
const getYouTubeId = (url) => {
  if (!url) return null;
  const regExp = /^.*(?:youtu\.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[1] && match[1].length === 11) ? match[1] : null;
};

const VoiceCard = ({ card, distance, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  let cardClass = "card-hidden";
  let currentScale = 0.5;

  if (distance === 0) {
    cardClass = "card-center";
    currentScale = 1;
  } else if (distance === 1) {
    cardClass = "card-adj";
    currentScale = 0.85; 
  } else if (distance === 2) {
    cardClass = "card-far";
    currentScale = 0.7;
  }

  // Check if it's a YouTube URL or a standard video URL (like Cloudinary)
  const youtubeId = getYouTubeId(card.videoUrl);
  const isYouTube = !!youtubeId;

  return (
    <motion.div 
      className={`voice-card ${cardClass}`}
      animate={{ scale: currentScale }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
    >
      <div 
        className="voice-thumbnail" 
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Render YouTube thumbnail OR native video based on the URL type */}
        {isYouTube ? (
          <img 
            src={`https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`}
            alt={`${card.name} preview`}
            className="voice-preview-image"
            style={{ objectFit: 'cover', width: '100%', height: '100%' }}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;
            }}
          />
        ) : (
          <video 
            src={`${card.videoUrl}#t=0.1`} 
            className="voice-preview-image"
            muted
            playsInline
            style={{ objectFit: 'cover', width: '100%', height: '100%' }}
          />
        )}
        
        {distance === 0 && (
          <div className="play-button">
            <div className="play-icon"></div>
          </div>
        )}

        <div className="voice-hover-overlay" style={{
          backgroundColor: isHovered && distance === 0 ? 'rgba(0,0,0,0.2)' : 'transparent', 
        }}></div>
      </div>

      <div className="voice-info">
        <div className="voice-name">{card.name}</div>
        <div className="voice-branch">{card.branch}</div>
        <div className="voice-category">{card.category}</div>
      </div>
    </motion.div>
  );
};

export default function VoicesSection({ voiceCards }) {
  const [currentCenter, setCurrentCenter] = useState(voiceCards.length);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [activeVideo, setActiveVideo] = useState(null);
  const [measurements, setMeasurements] = useState({ cardWidth: 280, totalItemWidth: 312 }); 
  
  const sectionRef = useRef(null);
  const autoScrollRef = useRef(null);
  const innerTrackRef = useRef(null);

  const extendedVoiceCards = [...voiceCards, ...voiceCards, ...voiceCards];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "start 10%"]
  });

  const headerScale = useTransform(scrollYProgress, [0, 0.55], [4, 1]);
  const headerY = useTransform(scrollYProgress, [0, 0.55], [200, 0]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.1, 0.55], [0, 1, 1]);

  const carouselOpacity = useTransform(scrollYProgress, [0.4, 0.9], [0, 1]);
  const carouselY = useTransform(scrollYProgress, [0.4, 0.9], [150, 0]);
  const carouselScale = useTransform(scrollYProgress, [0.4, 0.9], [0.8, 1]);

  useEffect(() => {
    const updateMeasurements = () => {
      if (innerTrackRef.current && innerTrackRef.current.children.length > 0) {
        const card = innerTrackRef.current.children[0];
        const cardWidth = card.offsetWidth; 
        const style = window.getComputedStyle(innerTrackRef.current);
        const gap = parseFloat(style.gap) || 32;
        if (cardWidth > 0) setMeasurements({ cardWidth, totalItemWidth: cardWidth + gap });
      }
    };
    updateMeasurements();
    window.addEventListener('resize', updateMeasurements);
    const timeoutId = setTimeout(updateMeasurements, 200); 
    return () => { window.removeEventListener('resize', updateMeasurements); clearTimeout(timeoutId); };
  }, []);

  useEffect(() => {
    if (!activeVideo) autoScrollRef.current = setInterval(() => setCurrentCenter(prev => prev + 1), 3500);
    return () => clearInterval(autoScrollRef.current);
  }, [activeVideo]);

  const handleMouseEnter = () => clearInterval(autoScrollRef.current);
  const handleMouseLeave = () => {
    if (!activeVideo) autoScrollRef.current = setInterval(() => setCurrentCenter(prev => prev + 1), 3500);
  };

  const nextSlide = () => setCurrentCenter(prev => prev + 1);
  const prevSlide = () => setCurrentCenter(prev => prev - 1);

  const handleTransitionEnd = () => {
    if (currentCenter >= voiceCards.length * 2) {
      setIsTransitioning(false);
      setCurrentCenter(currentCenter - voiceCards.length);
    } else if (currentCenter < voiceCards.length) {
      setIsTransitioning(false);
      setCurrentCenter(currentCenter + voiceCards.length);
    }
  };

  useEffect(() => {
    if (!isTransitioning) {
      if (innerTrackRef.current) void innerTrackRef.current.offsetHeight; 
      setIsTransitioning(true);
    }
  }, [isTransitioning]);

  const distanceToActiveCardCenter = (currentCenter * measurements.totalItemWidth) + (measurements.cardWidth / 2);

  // Determine if the currently active video is YouTube
  const activeYouTubeId = getYouTubeId(activeVideo);

  return (
    <section 
      className="voices-section" 
      id="testimonials" 
      ref={sectionRef} 
      style={{ overflow: 'hidden', paddingBottom: '4rem' }}
    >
      <motion.div 
        className="section-header" 
        style={{ 
          textAlign: 'center',
          scale: headerScale,
          y: headerY,
          opacity: headerOpacity,
          transformOrigin: 'center center',
          position: 'relative',
          zIndex: 10
        }}
      >
        <h2 style={{ whiteSpace: 'nowrap' }}><span>Voices</span> from Campus</h2>
        <p>Real stories from real students</p>
      </motion.div>

      <motion.div 
        className="carousel-container"
        style={{
          opacity: carouselOpacity,
          y: carouselY,
          scale: carouselScale
        }}
      >
        <button className="carousel-button prev" onClick={prevSlide} aria-label="Previous">
          <TbChevronLeft size={28} color="white" />
        </button>
        
        <div
          className="voices-grid-wrapper"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div
            ref={innerTrackRef}
            className="voices-grid-inner"
            style={{
              transform: `translateX(-${distanceToActiveCardCenter}px)`,
              transition: isTransitioning ? 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)' : 'none'
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {extendedVoiceCards.map((card, index) => {
              const distance = Math.abs(index - currentCenter);
              return (
                <VoiceCard 
                  key={`${index}-${card.name}`} 
                  card={card} 
                  distance={distance}
                  onClick={() => distance === 0 ? setActiveVideo(card.videoUrl) : setCurrentCenter(index)}
                />
              );
            })}
          </div>
        </div>

        <button className="carousel-button next" onClick={nextSlide} aria-label="Next">
          <TbChevronRight size={28} color="white" />
        </button>
      </motion.div>

      {/* Render the appropriate modal content based on the URL type */}
      {activeVideo && createPortal(
        <div className="video-modal-overlay" onClick={() => setActiveVideo(null)}>
          <div className="video-modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="video-modal-close" onClick={() => setActiveVideo(null)}>&times;</button>
            
            {activeYouTubeId ? (
              <iframe
                src={`https://www.youtube.com/embed/${activeYouTubeId}?autoplay=1`}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ width: '100%', height: '100%', backgroundColor: '#000', border: 'none' }}
              />
            ) : (
              <video 
                src={activeVideo} 
                controls 
                autoPlay 
                style={{ width: '100%', height: '100%', backgroundColor: '#000', objectFit: 'contain' }} 
              />
            )}
            
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
