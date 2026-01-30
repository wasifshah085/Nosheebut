import profileImage from '../assets/img/profile/nosheebutt.png'

const About = () => {
  const personalInfo = [
    { label: 'Name', value: 'Noshee Butt' },
    { label: 'Location', value: 'Lahore, Pakistan' },
    { label: 'Education', value: 'Virtual University of Pakistan' },
    { label: 'Email', value: 'nosheenkouser17@yahoo.com' },
    { label: 'Focus', value: 'Leadership & Empowerment' },
    { label: 'Operations', value: 'Pakistan' }
  ]

  return (
    <section id="about" className="about section light-background">
      {/* Section Title */}
      <div className="container section-title" data-aos="fade-up">
        <h2>About</h2>
        <div className="title-shape">
          <svg viewBox="0 0 200 20" xmlns="http://www.w3.org/2000/svg">
            <path d="M 0,10 C 40,0 60,20 100,10 C 140,0 160,20 200,10" fill="none" stroke="currentColor" strokeWidth="2"></path>
          </svg>
        </div>
        <p>A multifaceted leader bridging entrepreneurship, media, art, and social advocacy to create meaningful change</p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row align-items-center">

          <div className="col-lg-6 position-relative" data-aos="fade-right" data-aos-delay="200">
            <div className="about-image">
              <img src={profileImage} alt="Noshee Butt Profile" className="img-fluid rounded-4" />
            </div>
          </div>

          <div className="col-lg-6" data-aos="fade-left" data-aos-delay="300">
            <div className="about-content">
              <span className="subtitle">About Me</span>
              <h2>Entrepreneur | Author | Media Personality | Social Advocate</h2>

              <p className="lead mb-4">
                I believe in the power of combining business acumen with creative vision and social
                responsibility. My journey spans from the broadcasting studios of Pakistan to boardrooms, united by a single mission: empowering others to spread their wings.
              </p>

              <p className="mb-4">
                As the founder of multiple ventures across travel, education, beauty, and social welfare
                sectors, I have dedicated my career to creating platforms that uplift communities,
                particularly women, and provide pathways to success and self-expression.
              </p>

              <div className="personal-info">
                <div className="row g-4">
                  {personalInfo.map((info, index) => (
                    <div className="col-6" key={index}>
                      <div className="info-item">
                        <span className="label">{info.label}</span>
                        <span className="value">{info.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="signature mt-4">
                <div className="signature-info">
                  <h4>Noshee Butt</h4>
                  <p>Visionary Leader & Changemaker</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About
