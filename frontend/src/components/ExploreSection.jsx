import { useState } from 'react';
import { createPortal } from 'react-dom';

const FeaturedCard = ({ tour, setActiveVideo }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div
      className="explore-featured-card"
      onClick={() => setActiveVideo(tour.videoUrl)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img src={tour.thumbnail} alt={tour.title} className="explore-thumb-img" />
      <div className="explore-gradient" />
      <div
        className="explore-play-btn"
        style={{ transform: isHovered ? 'translate(-50%, -50%) scale(1.12)' : 'translate(-50%, -50%) scale(1)' }}
      >
        <div className="explore-play-icon" />
      </div>
      <div className="explore-card-info">
        <div className="explore-badges">
          {tour.duration && <span className="explore-duration">{tour.duration}</span>}
          <span className="explore-category">{tour.category}</span>
        </div>
        <div className="explore-title">{tour.title}</div>
      </div>
      <div className="explore-click-trap" />
    </div>
  );
};

const SecondaryCard = ({ tour, setActiveVideo }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div
      className="explore-secondary-card"
      onClick={() => setActiveVideo(tour.videoUrl)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img src={tour.thumbnail} alt={tour.title} className="explore-thumb-img" />
      <div className="explore-gradient" />
      <div
        className="explore-play-btn explore-play-btn--sm"
        style={{ transform: isHovered ? 'translate(-50%, -50%) scale(1.12)' : 'translate(-50%, -50%) scale(1)' }}
      >
        <div className="explore-play-icon" />
      </div>
      <div className="explore-card-info">
        <div className="explore-badges">
          {tour.duration && <span className="explore-duration">{tour.duration}</span>}
        </div>
        <div className="explore-title explore-title--sm">{tour.title}</div>
        {tour.subtitle && <div className="explore-subtitle">{tour.subtitle}</div>}
      </div>
      <div className="explore-click-trap" />
    </div>
  );
};

export default function ExploreSection({ exploreTours }) {
  const [activeVideo, setActiveVideo] = useState(null);
  const [featured, ...secondary] = exploreTours;

  return (
    <section className="explore-section" id="explore">
      <div className="explore-header">
        <div className="explore-label">
          <span>📷</span>
          IMMERSIVE EXPERIENCE
        </div>
        <h2>Explore <span style={{color:'#fc8849'}}>IITD</span>  Delhi</h2>
        <p>Take a virtual walk through our sprawling 320-acre campus and get a glimpse of the vibrant student life that awaits you</p>
      </div>

      <div className="explore-container">
        <div className="explore-grid">
          <FeaturedCard tour={featured} setActiveVideo={setActiveVideo} />
          <div className="explore-secondary-col">
            {secondary.map(tour => (
              <SecondaryCard key={tour.id} tour={tour} setActiveVideo={setActiveVideo} />
            ))}
          </div>
        </div>
      </div>

      {activeVideo && createPortal(
        <div className="video-modal-overlay" onClick={() => setActiveVideo(null)}>
          <div className="video-modal-container video-modal-container--landscape" onClick={e => e.stopPropagation()}>
            <button className="video-modal-close" onClick={() => setActiveVideo(null)}>&times;</button>
            <iframe src={activeVideo} allow="autoplay; encrypted-media" allowFullScreen title="Explore Video" />
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
