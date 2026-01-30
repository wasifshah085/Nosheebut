import { useEffect, useRef } from 'react'

const Expertise = () => {
  const skillsRef = useRef(null)
  const animatedRef = useRef(false)

  const skills = [
    {
      title: 'Leadership',
      description: 'Building and leading organizations from the ground up, fostering team growth, and driving strategic vision across multiple ventures.',
      percentage: 95
    },
    {
      title: 'Media & Communication',
      description: 'Professional broadcasting experience as an anchor and interviewer, with expertise in public speaking and content creation.',
      percentage: 90
    },
    {
      title: 'Entrepreneurship',
      description: 'Founding and scaling businesses across travel, education, beauty, and creative industries in Pakistan.',
      percentage: 95
    },
    {
      title: 'Social Advocacy',
      description: 'Championing women\'s rights, political engagement, and community development through grassroots initiatives.',
      percentage: 90
    }
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !animatedRef.current) {
            animatedRef.current = true
            const progressBars = entry.target.querySelectorAll('.progress-bar')
            progressBars.forEach(bar => {
              const value = bar.getAttribute('aria-valuenow')
              bar.style.width = `${value}%`
            })
          }
        })
      },
      { threshold: 0.2 }
    )

    if (skillsRef.current) {
      observer.observe(skillsRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="expertise" className="skills section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Areas of Expertise</h2>
        <div className="title-shape">
          <svg viewBox="0 0 200 20" xmlns="http://www.w3.org/2000/svg">
            <path d="M 0,10 C 40,0 60,20 100,10 C 140,0 160,20 200,10" fill="none" stroke="currentColor" strokeWidth="2"></path>
          </svg>
        </div>
        <p>Core competencies developed through years of diverse professional experience across multiple industries</p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row g-4 skills-animation" ref={skillsRef}>
          {skills.map((skill, index) => (
            <div
              className="col-md-6 col-lg-3"
              key={index}
              data-aos="fade-up"
              data-aos-delay={(index + 1) * 100}
            >
              <div className="skill-box">
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
                <span className="text-end d-block">{skill.percentage}%</span>
                <div className="progress">
                  <div
                    className="progress-bar"
                    role="progressbar"
                    aria-valuenow={skill.percentage}
                    aria-valuemin="0"
                    aria-valuemax="100"
                    style={{ width: 0 }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Expertise
