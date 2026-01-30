import heroImage from '../assets/img/profile/profile.png'

const Hero = () => {
  const stats = [
    { number: '6+', label: 'Ventures Founded' },
    { number: '2', label: 'Countries' },
    { number: '1', label: 'Published Book' }
  ]

  const handleClick = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="hero section">
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row align-items-center content">

          <div className="col-lg-6" data-aos="fade-up" data-aos-delay="200">
            <h2>Empowering Communities Through Leadership & Creativity</h2>
            <p className="lead">
              Entrepreneur, media personality, and social advocate dedicated to transforming
              lives through business innovation, artistic expression, and women's empowerment.
            </p>

            <div className="cta-buttons" data-aos="fade-up" data-aos-delay="300">
              <a
                href="#ventures"
                className="btn btn-primary"
                onClick={(e) => handleClick(e, '#ventures')}
              >
                Explore My Ventures
              </a>
              <a
                href="#contact"
                className="btn btn-outline"
                onClick={(e) => handleClick(e, '#contact')}
              >
                Get In Touch
              </a>
            </div>

            <div className="hero-stats" data-aos="fade-up" data-aos-delay="400">
              {stats.map((stat, index) => (
                <div className="stat-item" key={index}>
                  <span className="stat-number">{stat.number}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="col-lg-6">
            <div className="hero-image">
              <img
                src={heroImage}
                alt="Noshee Butt - Entrepreneur and Media Personality"
                className="img-fluid"
                data-aos="zoom-out"
                data-aos-delay="300"
              />
              <div className="shape-1"></div>
              <div className="shape-2"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
