// src/components/StudentLifeSection.jsx
import { useState, useRef } from 'react';
import { 
  TbMusic, TbTree, TbBook, TbTrophy, TbUsers, TbSchool, TbToolsKitchen2 
} from "react-icons/tb";
import starIcon from '../assets/star.png'; 

const scrollToSection = () => {
  const element = document.getElementById('student-life');
  
  if (element) {
    element.scrollIntoView({ 
      behavior: 'smooth', 
      block: 'start' 
    });
  }
};

// Extract YouTube video ID from URL
const getYouTubeId = (url) => {
  if (!url) return null;
  const regExp = /^.*(?:youtu\.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[1] && match[1].length === 11) ? match[1] : null;
};

export default function StudentLifeSection({ departments }) {
  const [activeDept, setActiveDept] = useState(departments[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const handleDeptChange = (dept) => {
    setActiveDept(dept);
    setIsPlaying(false); 
  };

  const ytId = getYouTubeId(activeDept.videoUrl);
  const isYouTube = !!ytId;
  const thumbnailUrl = isYouTube ? `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg` : null;

  const handlePlay = () => {
    setIsPlaying(true);
    if (!isYouTube && videoRef.current) {
      videoRef.current.play();
    }
  };

  return (
    <section className="day-in-life-section" id="student-life">
      {/* Header */}
      <div className="dil-header">
        <div className="dil-header-left">
          <img src={starIcon} alt="star" className="dil-star" />
          <div>
            <h2>Experience Student Life</h2>
            <p>Discover what a day looks like at IIT Delhi</p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="dil-content">
        
        {/* Phone Mockup with Floating Icons */}
        <div className="dil-phone-container">
          
          {/* Floating Animated Icons */}
          <div className="dil-floating-icons">
            <TbMusic className="dil-float-icon icon-1" />
            <TbTree className="dil-float-icon icon-2" />
            <TbBook className="dil-float-icon icon-3" />
            <TbTrophy className="dil-float-icon icon-4" />
            <TbUsers className="dil-float-icon icon-5" />
            <TbSchool className="dil-float-icon icon-6" />
            <TbToolsKitchen2 className="dil-float-icon icon-7" />
          </div>

          <div className="dil-phone">
            <div className="dil-notch"></div>
            
            <div className="dil-video-wrapper" onClick={!isPlaying ? handlePlay : undefined}>
              {activeDept.videoUrl ? (
                isPlaying ? (
                  isYouTube ? (
                    <iframe
                      key={activeDept.id}
                      src={`https://www.youtube.com/embed/${ytId}?autoplay=1&controls=0&rel=0&modestbranding=1`} 
                      title={activeDept.name}
                      className="dil-video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                      style={{ width: '100%', height: '160%', border: 'none' }}
                    />
                  ) : (
                    <video 
                      ref={videoRef}
                      key={activeDept.id}
                      src={activeDept.videoUrl} 
                      className="dil-video"
                      autoPlay
                      loop
                      playsInline
                    />
                  )
                ) : (
                  <>
                    {isYouTube ? (
                      <img 
                        src={thumbnailUrl} 
                        alt={activeDept.name} 
                        className="dil-video"
                        style={{ objectFit: 'cover' }}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
                        }}
                      />
                    ) : (
                      <video 
                        key={activeDept.id}
                        src={activeDept.videoUrl} 
                        className="dil-video"
                        playsInline
                        muted
                      />
                    )}
                    <div className="dil-play-btn">
                      <div className="dil-play-icon"></div>
                    </div>
                  </>
                )
              ) : (
                <div style={{ color: '#fff', textAlign: 'center', opacity: 0.5, padding: '50% 1rem' }}>
                  No Video Available
                </div>
              )}
            </div>

            <div className="dil-phone-top-info">IITD Reels</div>
            
            <div className="dil-phone-info">
              <h3>{activeDept.name}</h3>
              <p>@iitd.reels •</p>
            </div>
          </div>
        </div>

        {/* Info Card */}
        <div className="dil-info-card">
          <h2>{activeDept.name}</h2>
          <p>{activeDept.description}</p>
          <a 
            className="dil-visit-btn" 
            href={activeDept.websiteUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ textDecoration: 'none', display: 'inline-block' }}
          >
            Visit Department
          </a>
        </div>
      </div>

      {/* Title */}
      <div className="dil-title-large">
        A Day in their <span>Life.</span>
      </div>

      {/* Grid */}
      <div className="dil-grid-container">
        <div className="dil-grid-header">
          <span>PICK A DEPARTMENT</span>
          <span>{departments.length} departments</span>
        </div>
        
        <div className="dil-dept-grid">
          {departments.map(dept => {
            const IconComponent = dept.icon; 
            
            return (
              <button 
                key={dept.id} 
                className={`dil-dept-btn ${activeDept.id === dept.id ? 'active' : ''}`}
                onClick={() => {handleDeptChange(dept); scrollToSection();}}
              >
                <IconComponent 
                   className="dil-dept-icon" 
                   style={{ 
                     width: '32px', 
                     height: '32px', 
                     color: activeDept.id === dept.id ? '#ffffff' : '#48aeb1' 
                   }} 
                />
                <span>{dept.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}