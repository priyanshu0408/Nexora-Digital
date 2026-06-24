"use client";

const clientNames = [
  "Zenith Corp", "Stratos Tech", "Prism Colors", "Vitality Health", "Orion Industries",
  "Momentum Fit", "Lumière Gems", "PageTurn", "Evergreen Estates", "Crestwood Academy"
];

export default function Trust() {
  const row1 = clientNames.slice(0, 5);
  const row2 = clientNames.slice(5, 10);
  const row3 = [...clientNames];

  const renderMarqueeRow = (names, direction, speed) => {
    const tripled = [...names, ...names, ...names];
    return (
      <div className={`marquee-row ${direction}`} style={{ "--speed": speed }}>
        <div className="marquee-content">
          {tripled.map((name, idx) => (
            <div className="logo-card" key={idx}>
              <span className="partner-logo-text">{name}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section className="trust-section">
      <div className="container">
        <div className="trust-header">
          <h2 className="section-title">Trusted By Brands Across The Globe</h2>
          <p className="section-subtitle">
            Scaling startups, enterprises, healthcare institutions, real estate giants, e-commerce pioneers, and global organizations.
          </p>
        </div>

        <hr className="trust-divider" />

        <div className="marquees-container">
          {renderMarqueeRow(row1, "left", "30s")}
          {renderMarqueeRow(row2, "right", "40s")}
          {renderMarqueeRow(row3, "left", "35s")}
        </div>
      </div>

      <style jsx>{`
        .partner-logo-text {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--metallic-silver, #999);
          letter-spacing: 0.5px;
          text-transform: uppercase;
          white-space: nowrap;
          opacity: 0.7;
          transition: opacity 0.3s ease;
        }
        .logo-card:hover .partner-logo-text {
          opacity: 1;
          color: var(--primary-red, #F30808);
        }
      `}</style>
    </section>
  );
}
