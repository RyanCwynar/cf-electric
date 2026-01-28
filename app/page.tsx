"use client";

export default function Home() {
  return (
    <>
      {/* Demo Banner */}
      <div className="demo-banner">
        ✨ This is a free redesign mockup created by Byldr — <a href="https://ryancwynar.github.io">Learn More</a>
      </div>

      {/* Navigation */}
      <nav>
        <div className="nav-container">
          <a href="#" className="logo">
            <span className="logo-icon">⚡</span>
            C&F Electric
          </a>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
          <a href="tel:9547911114" className="nav-cta">
            (954) 791-1114
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Expert Electrical Contractors Since 1986</h1>
          <p>
            Trusted residential, commercial & industrial electrical services throughout South Florida. 
            From schools to airport runway lighting — we handle projects of any size.
          </p>
          <div className="hero-buttons">
            <a href="tel:9547911114" className="btn btn-primary">Call (954) 791-1114</a>
            <a href="#contact" className="btn btn-secondary">Get Free Quote</a>
          </div>
          <div className="hero-badges">
            <span>✓ Licensed & Insured</span>
            <span>✓ 38+ Years Experience</span>
            <span>✓ 24/7 Service Available</span>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <h2>Our Electrical Services</h2>
          <p className="section-subtitle">From the smallest residential call to the largest commercial building — we&apos;re fully equipped.</p>
          
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🏠</div>
              <h3>Residential</h3>
              <p>Complete electrical services for your home including wiring, panel upgrades, lighting, and repairs.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🏢</div>
              <h3>Commercial</h3>
              <p>Schools, retail spaces, offices — over 30 schools and hundreds of commercial projects completed.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🏭</div>
              <h3>Industrial</h3>
              <p>Heavy-duty electrical systems, generator installations, and UPS systems for industrial facilities.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">✈️</div>
              <h3>Airport Lighting</h3>
              <p>Runway and taxiway lighting at FLL International, Executive, North Perry, and Lantana airports.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">📡</div>
              <h3>Cell Sites</h3>
              <p>Hundreds of cell tower installations throughout South Florida with expert precision.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🔋</div>
              <h3>Generators & UPS</h3>
              <p>Large-scale generator and uninterruptible power supply installations for critical systems.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>About C&F Electric</h2>
              <p>
                Founded in 1986 by Tony Coppola and Kevin Flanagan, C&F Electric has been a major 
                force in the electrical contracting industry throughout South Florida for nearly four decades.
              </p>
              <p>
                With over 80 years of combined experience, we&apos;ve built lasting relationships with 
                customers from Miami-Dade County to West Palm Beach. Our goal is your complete satisfaction.
              </p>
              <ul className="about-list">
                <li>✓ LEED Certified Projects</li>
                <li>✓ Apprenticeship Training Programs</li>
                <li>✓ Fully Equipped Service Trucks</li>
                <li>✓ RCDD on Staff</li>
                <li>✓ Fiber Optic & Cat 5 Testing</li>
                <li>✓ Radio Dispatched Fleet</li>
              </ul>
            </div>
            <div className="about-stats">
              <div className="stat">
                <div className="stat-number">38+</div>
                <div className="stat-label">Years in Business</div>
              </div>
              <div className="stat">
                <div className="stat-number">30+</div>
                <div className="stat-label">Schools Completed</div>
              </div>
              <div className="stat">
                <div className="stat-number">100s</div>
                <div className="stat-label">Cell Sites Installed</div>
              </div>
              <div className="stat">
                <div className="stat-number">4</div>
                <div className="stat-label">Airports Served</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="container">
          <h2>Featured Projects</h2>
          <p className="section-subtitle">A selection of our completed work throughout South Florida</p>
          
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-image">✈️</div>
              <h3>Ft. Lauderdale International Airport</h3>
              <p>Taxi-way lighting installation</p>
            </div>
            <div className="project-card">
              <div className="project-image">🎓</div>
              <h3>Monarch High School</h3>
              <p>Complete electrical system</p>
            </div>
            <div className="project-card">
              <div className="project-image">🎓</div>
              <h3>Glades Middle School</h3>
              <p>Full electrical installation</p>
            </div>
            <div className="project-card">
              <div className="project-image">🔋</div>
              <h3>Industrial Generator Systems</h3>
              <p>Large-scale backup power</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <h2>Need an Electrical Contractor?</h2>
          <p>Whether it&apos;s a small repair or a major installation, we&apos;re here to help.</p>
          <a href="tel:9547911114" className="btn btn-primary btn-large">Call (954) 791-1114</a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2>Contact Us</h2>
          <div className="contact-grid">
            <div className="contact-info">
              <h3>Get In Touch</h3>
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <div>
                  <strong>Address</strong><br />
                  1660 N.W. 65th Avenue, Suite 5<br />
                  Plantation, FL 33313
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <div>
                  <strong>Phone</strong><br />
                  <a href="tel:9547911114">(954) 791-1114</a>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📠</span>
                <div>
                  <strong>Fax</strong><br />
                  (954) 791-2123
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">✉️</span>
                <div>
                  <strong>Email</strong><br />
                  <a href="mailto:info@cfelectric.com">info@cfelectric.com</a>
                </div>
              </div>
            </div>
            <div className="contact-form">
              <h3>Request a Quote</h3>
              <form>
                <input type="text" placeholder="Your Name" required />
                <input type="email" placeholder="Email Address" required />
                <input type="tel" placeholder="Phone Number" />
                <textarea placeholder="Describe your project..." rows={4}></textarea>
                <button type="submit" className="btn btn-primary">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <span className="logo-icon">⚡</span> C&F Electric, Inc.
              <p>Licensed electrical contractors serving South Florida since 1986.</p>
            </div>
            <div className="footer-links">
              <h4>Services</h4>
              <a href="#services">Residential</a>
              <a href="#services">Commercial</a>
              <a href="#services">Industrial</a>
              <a href="#services">Airport Lighting</a>
            </div>
            <div className="footer-links">
              <h4>Service Areas</h4>
              <span>Broward County</span>
              <span>Miami-Dade County</span>
              <span>Palm Beach County</span>
              <span>Monroe County</span>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 C&F Electric, Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        :root {
          --primary: #1e40af;
          --primary-dark: #1e3a8a;
          --accent: #f59e0b;
          --dark: #1f2937;
          --light: #f3f4f6;
          --white: #ffffff;
        }

        /* Demo Banner */
        .demo-banner {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          background: var(--accent);
          color: white;
          text-align: center;
          padding: 0.5rem 1rem;
          font-size: 0.85rem;
          font-weight: 500;
          z-index: 1001;
        }
        .demo-banner a { color: white; text-decoration: underline; }

        /* Navigation */
        nav {
          position: fixed;
          top: 36px;
          left: 0;
          right: 0;
          background: var(--white);
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          z-index: 1000;
          padding: 1rem 2rem;
        }
        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary);
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .logo-icon { font-size: 1.5rem; }
        .nav-links {
          display: flex;
          gap: 2rem;
        }
        .nav-links a {
          color: var(--dark);
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s;
        }
        .nav-links a:hover { color: var(--primary); }
        .nav-cta {
          background: var(--primary);
          color: var(--white);
          padding: 0.75rem 1.5rem;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          transition: background 0.3s;
        }
        .nav-cta:hover { background: var(--primary-dark); }

        /* Hero */
        .hero {
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
          color: var(--white);
          padding: 10rem 2rem 6rem;
          text-align: center;
        }
        .hero-content {
          max-width: 800px;
          margin: 0 auto;
        }
        .hero h1 {
          font-size: 3rem;
          margin-bottom: 1.5rem;
          line-height: 1.2;
        }
        .hero p {
          font-size: 1.25rem;
          opacity: 0.9;
          margin-bottom: 2rem;
        }
        .hero-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          margin-bottom: 2rem;
        }
        .hero-badges {
          display: flex;
          gap: 2rem;
          justify-content: center;
          flex-wrap: wrap;
          font-size: 0.9rem;
          opacity: 0.9;
        }

        /* Buttons */
        .btn {
          padding: 1rem 2rem;
          border-radius: 8px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s;
          border: none;
          cursor: pointer;
          display: inline-block;
        }
        .btn-primary {
          background: var(--accent);
          color: var(--dark);
        }
        .btn-primary:hover { background: #d97706; }
        .btn-secondary {
          background: transparent;
          color: var(--white);
          border: 2px solid var(--white);
        }
        .btn-secondary:hover { background: rgba(255,255,255,0.1); }
        .btn-large { padding: 1.25rem 2.5rem; font-size: 1.1rem; }

        /* Container */
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        /* Services */
        .services {
          padding: 5rem 2rem;
          background: var(--white);
        }
        .services h2 {
          text-align: center;
          font-size: 2.5rem;
          color: var(--dark);
          margin-bottom: 0.5rem;
        }
        .section-subtitle {
          text-align: center;
          color: #6b7280;
          margin-bottom: 3rem;
        }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        .service-card {
          background: var(--light);
          padding: 2rem;
          border-radius: 12px;
          text-align: center;
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .service-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        .service-icon { font-size: 3rem; margin-bottom: 1rem; }
        .service-card h3 { color: var(--dark); margin-bottom: 0.5rem; }
        .service-card p { color: #6b7280; font-size: 0.95rem; }

        /* About */
        .about {
          padding: 5rem 2rem;
          background: var(--light);
        }
        .about-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        .about h2 {
          font-size: 2.5rem;
          color: var(--dark);
          margin-bottom: 1.5rem;
        }
        .about p { color: #4b5563; margin-bottom: 1rem; line-height: 1.7; }
        .about-list {
          list-style: none;
          padding: 0;
          margin-top: 1.5rem;
        }
        .about-list li {
          padding: 0.5rem 0;
          color: var(--dark);
          font-weight: 500;
        }
        .about-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }
        .stat {
          background: var(--white);
          padding: 2rem;
          border-radius: 12px;
          text-align: center;
          box-shadow: 0 4px 15px rgba(0,0,0,0.05);
        }
        .stat-number {
          font-size: 3rem;
          font-weight: 700;
          color: var(--primary);
        }
        .stat-label { color: #6b7280; margin-top: 0.5rem; }

        /* Projects */
        .projects {
          padding: 5rem 2rem;
          background: var(--white);
        }
        .projects h2 {
          text-align: center;
          font-size: 2.5rem;
          color: var(--dark);
          margin-bottom: 0.5rem;
        }
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }
        .project-card {
          background: var(--light);
          border-radius: 12px;
          overflow: hidden;
          text-align: center;
          padding: 2rem 1rem;
        }
        .project-image {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        .project-card h3 { font-size: 1rem; color: var(--dark); margin-bottom: 0.25rem; }
        .project-card p { color: #6b7280; font-size: 0.85rem; }

        /* CTA */
        .cta {
          padding: 5rem 2rem;
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
          text-align: center;
          color: var(--white);
        }
        .cta h2 { font-size: 2.5rem; margin-bottom: 1rem; }
        .cta p { opacity: 0.9; margin-bottom: 2rem; }

        /* Contact */
        .contact {
          padding: 5rem 2rem;
          background: var(--light);
        }
        .contact h2 {
          text-align: center;
          font-size: 2.5rem;
          color: var(--dark);
          margin-bottom: 3rem;
        }
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
        }
        .contact-info h3, .contact-form h3 {
          font-size: 1.5rem;
          color: var(--dark);
          margin-bottom: 1.5rem;
        }
        .contact-item {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }
        .contact-icon { font-size: 1.5rem; }
        .contact-item a {
          color: var(--primary);
          text-decoration: none;
        }
        .contact-item a:hover { text-decoration: underline; }
        .contact-form form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .contact-form input,
        .contact-form textarea {
          padding: 1rem;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 1rem;
          font-family: inherit;
        }
        .contact-form input:focus,
        .contact-form textarea:focus {
          outline: none;
          border-color: var(--primary);
        }

        /* Footer */
        footer {
          background: var(--dark);
          color: var(--white);
          padding: 4rem 2rem 2rem;
        }
        .footer-content {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 3rem;
          margin-bottom: 3rem;
        }
        .footer-brand {
          font-size: 1.25rem;
          font-weight: 700;
        }
        .footer-brand p {
          font-weight: 400;
          font-size: 0.9rem;
          opacity: 0.7;
          margin-top: 0.5rem;
        }
        .footer-links h4 { margin-bottom: 1rem; }
        .footer-links a, .footer-links span {
          display: block;
          color: rgba(255,255,255,0.7);
          text-decoration: none;
          padding: 0.25rem 0;
          font-size: 0.9rem;
        }
        .footer-links a:hover { color: var(--white); }
        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.1);
          padding-top: 2rem;
          text-align: center;
          opacity: 0.7;
          font-size: 0.9rem;
        }

        /* Mobile Responsive */
        @media (max-width: 768px) {
          .demo-banner { font-size: 0.7rem; padding: 0.4rem 0.75rem; }
          nav { top: 32px; padding: 0.5rem 1rem; }
          .logo { font-size: 1rem; }
          .nav-links { display: none; }
          .nav-cta { padding: 0.5rem 0.75rem; font-size: 0.85rem; white-space: nowrap; }
          
          .hero { padding: 8rem 1rem 4rem; }
          .hero h1 { font-size: 1.75rem; }
          .hero p { font-size: 1rem; }
          .hero-buttons { flex-direction: column; }
          .hero-badges { flex-direction: column; gap: 0.5rem; }
          
          .services-grid { grid-template-columns: 1fr; }
          .about-content { grid-template-columns: 1fr; }
          .about-stats { grid-template-columns: 1fr 1fr; }
          .projects-grid { grid-template-columns: 1fr 1fr; }
          .contact-grid { grid-template-columns: 1fr; }
          .footer-content { grid-template-columns: 1fr; gap: 2rem; }
        }
      `}</style>
    </>
  );
}
