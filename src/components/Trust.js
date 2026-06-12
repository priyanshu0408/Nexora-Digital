"use client";

export default function Trust() {
  const row1Logos = [
    "/images/clients/tata.png",
    "/images/clients/HCL.png",
    "/images/clients/ASIANPAINTS.webp",
    "/images/clients/appolo.png",
    "/images/clients/MURUGAPPA.webp"
  ];

  const row2Logos = [
    "/images/clients/WAKEUPLIFE.webp",
    "/images/clients/Jewelsify.webp",
    "/images/clients/bookpal.png",
    "/images/clients/sethi.png",
    "/images/clients/radcliffe.webp"
  ];

  const row3Logos = [
    "/images/clients/tata.png",
    "/images/clients/HCL.png",
    "/images/clients/ASIANPAINTS.webp",
    "/images/clients/appolo.png",
    "/images/clients/MURUGAPPA.webp",
    "/images/clients/WAKEUPLIFE.webp",
    "/images/clients/Jewelsify.webp",
    "/images/clients/bookpal.png",
    "/images/clients/sethi.png",
    "/images/clients/radcliffe.webp"
  ];

  const renderMarqueeRow = (logos, direction, speed) => {
    // Duplicate logos array to make continuous scrolling seamless
    const doubledLogos = [...logos, ...logos, ...logos];
    return (
      <div className={`marquee-row ${direction}`} style={{ "--speed": speed }}>
        <div className="marquee-content">
          {doubledLogos.map((logo, idx) => (
            <div className="logo-card" key={idx}>
              <img
                src={logo}
                alt="Partner Brand Logo"
                className="partner-logo"
                loading="lazy"
              />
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
          {renderMarqueeRow(row1Logos, "left", "30s")}
          {renderMarqueeRow(row2Logos, "right", "40s")}
          {renderMarqueeRow(row3Logos, "left", "35s")}
        </div>
      </div>
    </section>
  );
}
