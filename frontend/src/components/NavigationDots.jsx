export default function NavigationDots({ activeSection, setActiveSection }) {
  return (
    <div className="nav-dots">
      {[0, 1, 2, 3].map((index) => (
        <div
          key={index}
          className={`dot ${activeSection === index ? 'active' : 'inactive'}`}
          onClick={() => setActiveSection(index)}
        ></div>
      ))}
    </div>
  );
}
