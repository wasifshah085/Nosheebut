const Journey = () => {
  const experiences = [
    {
      company: 'Fanama Travels & Tours',
      period: 'Current',
      position: 'Owner & CEO',
      description: 'Leading a premier travel and tourism company. Providing comprehensive travel solutions, tour packages, and hospitality services to clients.',
      highlights: [
        'Strategic leadership and business development',
        'Building partnerships with travel networks',
        'Delivering exceptional customer experiences in travel services'
      ]
    },
    {
      company: 'Pakistan Broadcasting Corporation',
      period: 'Lahore',
      position: 'Anchor / Interviewer',
      description: 'Conducting interviews and anchoring programs on Pakistan\'s national broadcasting network, bringing stories and conversations that matter to millions of viewers.',
      highlights: [
        'Hosted engaging interviews with public figures and thought leaders',
        'Developed compelling narrative content for broadcast',
        'Built a strong media presence and public communication skills'
      ]
    },
    {
      company: 'Wings School of Art',
      period: 'Current',
      position: 'CEO & Founder',
      description: 'Established an art education institution dedicated to nurturing creative talent and providing quality arts education to aspiring artists of all ages.',
      highlights: []
    },
    {
      company: 'Sheen Beauty Bank',
      period: 'Current',
      position: 'CEO & Founder',
      description: 'Leading a beauty industry venture focused on providing quality beauty products and services, empowering women through self-care and confidence building.',
      highlights: []
    },
    {
      company: 'Awami Workers Party',
      period: 'Lahore',
      position: 'Women Secretary',
      description: 'Advocating for women\'s rights and political representation within the party structure, mobilizing grassroots support and championing gender equality in political discourse.',
      highlights: []
    },
    {
      company: 'HumSub',
      period: 'Ongoing',
      position: 'Creative Writer & Blogger',
      description: 'Contributing thought-provoking articles and creative content, sharing perspectives on social issues, entrepreneurship, and women\'s empowerment through the written word.',
      highlights: []
    }
  ]

  const education = [
    {
      institution: 'Virtual University of Pakistan',
      period: 'Pakistan',
      degree: 'Higher Education',
      description: 'Pursued academic studies while simultaneously building entrepreneurial ventures, demonstrating a commitment to continuous learning and professional development.'
    }
  ]

  const publications = [
    {
      title: 'ہمارے جسم تمہاری مرضی؟',
      subtitle: 'Our Bodies, Your Will?',
      type: 'Published Book',
      description: 'A powerful literary work exploring themes of bodily autonomy, women\'s rights, and social consciousness. This book represents a significant contribution to the discourse on women\'s empowerment in South Asian society.'
    }
  ]

  return (
    <section id="journey" className="resume section">
      {/* Section Title */}
      <div className="container section-title" data-aos="fade-up">
        <h2>My Journey</h2>
        <div className="title-shape">
          <svg viewBox="0 0 200 20" xmlns="http://www.w3.org/2000/svg">
            <path d="M 0,10 C 40,0 60,20 100,10 C 140,0 160,20 200,10" fill="none" stroke="currentColor" strokeWidth="2"></path>
          </svg>
        </div>
        <p>A timeline of growth, leadership, and impact across entrepreneurship, media, and social advocacy</p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row">
          <div className="col-12">
            <div className="resume-wrapper">

              {/* Work Experience */}
              <div className="resume-block" data-aos="fade-up">
                <h2>Professional Experience</h2>
                <p className="lead">From media studios to corporate boardrooms, each role has shaped my vision of empowering communities through leadership.</p>

                <div className="timeline">
                  {experiences.map((exp, index) => (
                    <div
                      className="timeline-item"
                      key={index}
                      data-aos="fade-up"
                      data-aos-delay={(index + 2) * 100}
                    >
                      <div className="timeline-left">
                        <h4 className="company">{exp.company}</h4>
                        <span className="period">{exp.period}</span>
                      </div>
                      <div className="timeline-dot"></div>
                      <div className="timeline-right">
                        <h3 className="position">{exp.position}</h3>
                        <p className="description">{exp.description}</p>
                        {exp.highlights.length > 0 && (
                          <ul>
                            {exp.highlights.map((highlight, i) => (
                              <li key={i}>{highlight}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="resume-block" data-aos="fade-up" data-aos-delay="100">
                <h2>Education</h2>
                <p className="lead">Academic foundation combined with real-world experience.</p>

                <div className="timeline">
                  {education.map((edu, index) => (
                    <div
                      className="timeline-item"
                      key={index}
                      data-aos="fade-up"
                      data-aos-delay={(index + 2) * 100}
                    >
                      <div className="timeline-left">
                        <h4 className="company">{edu.institution}</h4>
                        <span className="period">{edu.period}</span>
                      </div>
                      <div className="timeline-dot"></div>
                      <div className="timeline-right">
                        <h3 className="position">{edu.degree}</h3>
                        <p className="description">{edu.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Publications */}
              <div className="resume-block" data-aos="fade-up" data-aos-delay="100">
                <h2>Publications</h2>
                <p className="lead">Literary contributions to social discourse and women's empowerment.</p>

                <div className="timeline">
                  {publications.map((pub, index) => (
                    <div
                      className="timeline-item"
                      key={index}
                      data-aos="fade-up"
                      data-aos-delay={(index + 2) * 100}
                    >
                      <div className="timeline-left">
                        <h4 className="company">{pub.type}</h4>
                        <span className="period">Author</span>
                      </div>
                      <div className="timeline-dot"></div>
                      <div className="timeline-right">
                        <h3 className="position">{pub.title}</h3>
                        <p className="description" style={{ fontStyle: 'italic', marginBottom: '0.5rem' }}>{pub.subtitle}</p>
                        <p className="description">{pub.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Journey
