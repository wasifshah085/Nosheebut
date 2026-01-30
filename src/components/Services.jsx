const Services = () => {
  const services = [
    {
      icon: 'bi-briefcase',
      title: 'Business Leadership',
      description: 'Building and scaling ventures across travel, beauty, and education sectors with a focus on sustainable growth and community impact.',
      link: '#ventures'
    },
    {
      icon: 'bi-broadcast',
      title: 'Media & Broadcasting',
      description: 'Professional anchoring, interviewing, and content creation that brings important stories and conversations to national audiences.',
      link: '#ventures'
    },
    {
      icon: 'bi-palette',
      title: 'Arts Education',
      description: 'Nurturing creative talent through structured art education programs that foster artistic expression and professional development.',
      link: '#ventures'
    },
    {
      icon: 'bi-people',
      title: 'Women\'s Empowerment',
      description: 'Advocating for women\'s rights, political representation, and economic empowerment through grassroots initiatives and mentorship.',
      link: '#ventures'
    }
  ]

  const handleClick = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="services" className="services section">
      {/* Section Title */}
      <div className="container section-title" data-aos="fade-up">
        <h2>What I Do</h2>
        <div className="title-shape">
          <svg viewBox="0 0 200 20" xmlns="http://www.w3.org/2000/svg">
            <path d="M 0,10 C 40,0 60,20 100,10 C 140,0 160,20 200,10" fill="none" stroke="currentColor" strokeWidth="2"></path>
          </svg>
        </div>
        <p>Areas where I create impact through leadership, creativity, and community engagement</p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row align-items-center">

          <div className="col-lg-4 mb-5 mb-lg-0">
            <h2 className="fw-bold mb-4 servies-title">
              Creating opportunities and empowering communities across multiple sectors
            </h2>
            <p className="mb-4">
              My work spans entrepreneurship, media, arts education, and social advocacy - all
              united by a commitment to uplift others and create lasting positive change.
            </p>
            <a
              href="#contact"
              className="btn btn-outline-primary"
              onClick={(e) => handleClick(e, '#contact')}
            >
              Work With Me
            </a>
          </div>

          <div className="col-lg-8">
            <div className="row g-4">
              {services.map((service, index) => (
                <div
                  className="col-md-6"
                  key={index}
                  data-aos="fade-up"
                  data-aos-delay={(index + 2) * 100}
                >
                  <div className="service-item">
                    <i className={`bi ${service.icon} icon`}></i>
                    <h3>
                      <a href={service.link} onClick={(e) => handleClick(e, service.link)}>
                        {service.title}
                      </a>
                    </h3>
                    <p>{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Services
