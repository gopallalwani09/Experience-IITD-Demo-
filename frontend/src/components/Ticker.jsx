export default function Ticker({ items }) {
  return (
    <div className="ticker-wrapper">
      <div className="ticker">
        {[...items, ...items, ...items].map((item, index) => (
          <span key={index} className="ticker-item">
            {item}
            <span className="ticker-dot">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
