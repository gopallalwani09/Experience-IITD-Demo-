import { useEffect } from 'react';

export default function OurTeam() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="our-team-page">
      <div className="our-team-hero">
        <div className="our-team-hero-bg-glow"></div>
        <div className="our-team-hero-content">
          <h1>
            Our <span>Team</span>
          </h1>
        </div>
      </div>

      <div className="our-team-photo-section">
        <div className="our-team-photo-wrapper">
          <img
            src="/our_team_photo.jpg"
            alt="Experience IITD Team"
            className="our-team-photo"
          />
        </div>
      </div>

    </div>
  );
}
