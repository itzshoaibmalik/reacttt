export default function About() {
  return (
    <main>
      <section className="section section--padded is-visible">
        <div className="section-heading">
          <p className="eyebrow">Our Mission</p>
          <h2>Redefining Travel for the Future</h2>
          <p>
            At BeyondTheHorizon, we believe travel should be more than just a destination—it's 
            about transformation, discovery, and pushing boundaries. We leverage cutting-edge 
            technology and human expertise to craft extraordinary journeys that inspire and elevate.
          </p>
        </div> 
      </section>

      <section className="section is-visible">
        <div className="section-heading">
          <p className="eyebrow">What Drives Us</p>
          <h2>Our Core Values</h2>
        </div>
        <div className="feature-grid">
          <article className="feature">
            <div className="feature-icon">🚀</div>
            <h3>Innovation First</h3>
            <p>Pioneering AI-powered itineraries and immersive experiences that set new standards in travel.</p>
          </article>
          <article className="feature">
            <div className="feature-icon">🌐</div>
            <h3>Global Vision</h3>
            <p>Connecting travelers to uncharted territories across 42 countries with authentic local insights.</p>
          </article>
          <article className="feature">
            <div className="feature-icon">⚡</div>
            <h3>Excellence Always</h3>
            <p>Delivering premium experiences with 24/7 support and meticulous attention to every detail.</p>
          </article>
        </div>
      </section>

      <section className="section section--alt is-visible">
        <div className="section-heading">
          <p className="eyebrow">Meet The Team</p>
          <h2>The Minds Behind Your Journey</h2>
          <p>A passionate team dedicated to transforming how the world travels.</p>
        </div>
        
        <div className="team-grid">
          <div className="team-card team-card-founder">
            <div className="team-avatar">
              <span className="avatar-icon">SG</span>
            </div>
            <h3>Shlok Gupta</h3>
            <p className="team-role">Founder & CEO</p>
            <p className="team-bio">
              Visionary leader driving innovation in travel technology. Passionate about creating 
              experiences that push boundaries and inspire exploration.
            </p>
          </div>

          <div className="team-card">
            <div className="team-avatar">
              <span className="avatar-icon">SM</span>
            </div>
            <h3>Shoaib Malik</h3>
            <p className="team-role">Co-Founder & Operations</p>
            <p className="team-bio">
              Expert in logistics and global partnerships, ensuring seamless travel experiences 
              across every destination.
            </p>
          </div>

          <div className="team-card">
            <div className="team-avatar">
              <span className="avatar-icon">SH</span>
            </div>
            <h3>Shivani</h3>
            <p className="team-role">Head of Experience Design</p>
            <p className="team-bio">
              Creative force behind our curated journeys, crafting unforgettable moments that 
              resonate with every traveler.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
