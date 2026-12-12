import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import modalImg from '../assets/modal.png';
import star from '../assets/star.png'; // Used in the header of the fullscreen modal
import calenderIcon from '../assets/Calender_Icon.svg'; // Used in the side card of the fullscreen modal
import locationIcon from '../assets/location_Icon.svg'; // Used in the side card of the fullscreen modal
import ostar from '../assets/orange_star.png'; // Used in the background of the welcome modal
import { MdCalendarToday, MdLocationOn } from 'react-icons/md';

const TOTAL_PHOTOS = 6;

export default function EventModal({view,setView}) {
   // 'closed', 'welcome', 'fullscreen'
  const [lightboxIndex, setLightboxIndex] = useState(null); // null = closed, 0-5 = open

  const openLightbox = (i) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const prevPhoto = useCallback(() => setLightboxIndex(i => (i - 1 + TOTAL_PHOTOS) % TOTAL_PHOTOS), []);
  const nextPhoto = useCallback(() => setLightboxIndex(i => (i + 1) % TOTAL_PHOTOS), []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') prevPhoto();
      else if (e.key === 'ArrowRight') nextPhoto();
      else if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, prevPhoto, nextPhoto]);

  // Pop up the welcome modal after 1.5 seconds
  // Commented out to disable the popup
  // useEffect(() => {
  //   const timer = setTimeout(() => setView('welcome'), 1500);
  //   return () => clearTimeout(timer);
  // }, []);

  const closeAll = () => setView('closed');

  if (view === 'closed') return null;

  // --- VIEW 1: THE SMALL WELCOME MODAL ---
  if (view === 'welcome') {
    return (
      <div className="event-modal-overlay" onClick={closeAll}>
        <div 
          className="event-modal-container" 
          onClick={(e) => e.stopPropagation()}
          style={{ backgroundImage: `url(${modalImg})` }}
        >
          <div className="modal-bg-overlay"></div>
          <button className="event-modal-close" onClick={closeAll}>&times;</button>
          
          <div className="event-modal-content">
            <div className="event-text-area">
              <span className="event-badge">UPCOMING EVENT</span>
              <h2 className="event-title">Open House IITD</h2>
              <p className="event-desc">
                Join us for an exclusive open house event! Explore our campus, meet current students, and discover what makes IIT Delhi special.
              </p>

              <div className="event-details-box">
                <div className="event-detail-item">
                  <span><strong>Date:</strong> June 6, 2026</span>
                </div>
                <div className="event-detail-item">
                  <span><strong>Location:</strong> IIT Delhi Campus</span>
                </div>
              </div>
            </div>

            <div className="event-buttons">
              {/* This button triggers the switch to fullscreen! */}
              <button className="btn-solid" onClick={() => setView('fullscreen')}>Learn More</button>
              <button  className="btn-outline">

              <a href='https://forms.gle/qjKACYDhtqh6rTvWA' style={{all:'unset'}} onClick={closeAll}>Register Now</a>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- VIEW 2: THE FULLSCREEN DETAILS MODAL ---
  return (
    <div className="fullscreen-modal-overlay" onClick={closeAll}>
      <div className="fullscreen-modal-container" onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <header className="fs-header">
          <div className="fs-header-left">
            <img src={star} alt="" />
            <div>
              <h3>Experience Events</h3>
              <p>Discover what's happening at IIT Delhi</p>
            </div>
          </div>
          <button className="fs-close" onClick={closeAll}>&times;</button>
        </header>

        <div className="fs-content">
          {/* Top Section Cards */}
          <div className="fs-hero-grid">
            <div className="fs-main-card">
              <span className="fs-exclusive-tag">• EXCLUSIVELY FOR JEE ADVANCED QUALIFIED STUDENTS</span>
              <h1>Open House 2026 <br/><span style={{fontSize: "2.2rem", fontWeight: "400"}}>IIT Delhi</span></h1>
              <p>Experience IIT Delhi firsthand. Explore our world-class campus, interact with current students and faculty, attend workshops and lab demonstrations, and get answers to all your questions about life at IITD.</p>
               <a href="https://home.iitd.ac.in" target="_blank" rel="noopener noreferrer" className="fs-visit-btn">Visit Official Website →</a>
            </div>
            
            <div className="fs-side-card">
              <div className="fs-calendar-icon">
                <img src={calenderIcon} alt="" />
              </div>
              <h2>Register Now </h2>
              <p>Don't miss out on this exclusive opportunity to explore IIT Delhi!</p>
              <a href="https://forms.gle/qjKACYDhtqh6rTvWA" style={{textDecoration:'none'}} target="_blank" rel="noopener noreferrer" className="fs-notify-btn">Register Now</a>
            </div>
          </div>

          {/* Venues Section */}
          <section className="fs-section">
            <h4 className="fs-section-title">This Year's Venues</h4>
            <div className="fs-venue-grid">
              {[
                { name: 'IIT Delhi', loc: 'New Delhi', date: 'June 6, 2026',active:true },
                { name: 'University of Hyderabad', loc: 'Hyderabad', date: 'June 6, 2026' },
                { name: 'IISc Bengaluru', loc: 'Bengaluru', date: 'June 7, 2026' }
              ].map((v, i) => (
                <div key={i} className="fs-venue-card">
                  <div className="fs-venue-icon"><MdLocationOn color={!v.active ? 'currentColor' : '#48aeb1'} /></div>
                  <h5>{v.name}</h5>
                  <p>{v.loc}</p>
                  <div className="fs-venue-date"><MdCalendarToday color={!v.active ? 'currentColor' : '#48aeb1'} /> {v.date}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom Grid */}
          <div className="fs-bottom-grid">
            <div className="fs-expect-section">
              <h4 className="fs-section-title">What to Expect</h4>
              <div className="fs-expect-list">
                {['Campus Tours', 'Student Interactions', 'Cultural Performances', 'Department Visits', 'Lab Demonstrations', 'Faculty Talks', 'Q&A Sessions', 'Campus Life'].map((item, i) => (
                  <div key={i} className="fs-expect-item"> {item}</div>
                ))}
              </div>
            </div>
            
            <div className="fs-glimpse-section">
              <h4 className="fs-section-title">Past Glimpses 📷</h4>
              <div className="fs-glimpse-grid">
                {[1, 2, 3, 4, 5, 6].map((n, i) => (
                  <img
                    key={n}
                    src={`/open_${n}.jpeg`}
                    alt={`Open House glimpse ${n}`}
                    className="fs-glimpse-thumb"
                    onClick={() => openLightbox(i)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

      {lightboxIndex !== null && createPortal(
        <div className="lb-overlay" onClick={(e) => { e.stopPropagation(); closeLightbox(); }}>
          <button className="lb-arrow lb-prev" onClick={(e) => { e.stopPropagation(); prevPhoto(); }}>&#8249;</button>
          <img
            className="lb-img"
            src={`/open_${lightboxIndex + 1}.jpeg`}
            alt={`Open House glimpse ${lightboxIndex + 1}`}
            onClick={(e) => e.stopPropagation()}
          />
          <button className="lb-arrow lb-next" onClick={(e) => { e.stopPropagation(); nextPhoto(); }}>&#8250;</button>
          <button className="lb-close" onClick={closeLightbox}>&times;</button>
          <div className="lb-counter">{lightboxIndex + 1} / {TOTAL_PHOTOS}</div>
        </div>,
        document.body
      )}
    </div>
  );
}