import { useState } from 'react'

const Ventures = () => {
  const [activeFilter, setActiveFilter] = useState('*')

  const filters = [
    { key: '*', label: 'All Ventures' },
    { key: 'business', label: 'Business' },
    { key: 'media', label: 'Media' },
    { key: 'social', label: 'Social Impact' },
    { key: 'creative', label: 'Creative' }
  ]

  const ventures = [
    {
      id: 1,
      icon: 'bi-airplane',
      category: 'Business',
      title: 'Fanama Travels & Tours',
      description: 'A premier travel and tourism company offering comprehensive travel solutions, tour packages, and exceptional hospitality services across the Middle East.',
      filters: ['business']
    },
    {
      id: 2,
      icon: 'bi-broadcast',
      category: 'Media - Lahore',
      title: 'Pakistan Broadcasting Corporation',
      description: 'Professional broadcasting career as an anchor and interviewer, conducting engaging interviews and bringing important stories to national audiences.',
      filters: ['media']
    },
    {
      id: 3,
      icon: 'bi-heart',
      category: 'Social Impact',
      title: 'Wings - Bhar Lo Uraan',
      description: 'A social initiative founded to empower individuals to spread their wings and soar towards their dreams through community support and mentorship programs.',
      filters: ['social']
    },
    {
      id: 4,
      icon: 'bi-palette',
      category: 'Creative - Education',
      title: 'Wings School of Art',
      description: 'An art education institution dedicated to nurturing creative talent, providing quality arts training and fostering artistic expression in aspiring artists.',
      filters: ['creative']
    },
    {
      id: 5,
      icon: 'bi-gem',
      category: 'Business - Beauty',
      title: 'Sheen Beauty Bank',
      description: 'A beauty industry venture providing quality products and services, empowering women through self-care, confidence building, and beauty education.',
      filters: ['business']
    },
    {
      id: 6,
      icon: 'bi-pencil',
      category: 'Creative - Writing',
      title: 'Creative Writing & Blogging',
      description: 'Contributing thought-provoking articles and creative content at HumSub, sharing perspectives on social issues, entrepreneurship, and women\'s empowerment.',
      filters: ['creative', 'media']
    },
    {
      id: 7,
      icon: 'bi-book',
      category: 'Creative - Published Author',
      title: 'ہمارے جسم تمہاری مرضی؟ (Our Bodies, Your Will?)',
      description: 'A powerful literary work exploring themes of bodily autonomy, women\'s rights, and social consciousness. This book reflects a deep commitment to advocating for women\'s empowerment through the written word.',
      filters: ['creative']
    }
  ]

  const filteredVentures = activeFilter === '*'
    ? ventures
    : ventures.filter(v => v.filters.includes(activeFilter))

  return (
    <section id="ventures" className="portfolio section">
      {/* Section Title */}
      <div className="container section-title" data-aos="fade-up">
        <h2>Ventures & Initiatives</h2>
        <div className="title-shape">
          <svg viewBox="0 0 200 20" xmlns="http://www.w3.org/2000/svg">
            <path d="M 0,10 C 40,0 60,20 100,10 C 140,0 160,20 200,10" fill="none" stroke="currentColor" strokeWidth="2"></path>
          </svg>
        </div>
        <p>A portfolio of businesses and initiatives across travel, arts, beauty, media, and social impact</p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        {/* Filter Buttons */}
        <div className="portfolio-filters-container" data-aos="fade-up" data-aos-delay="200">
          <ul className="portfolio-filters isotope-filters">
            {filters.map(filter => (
              <li
                key={filter.key}
                className={activeFilter === filter.key ? 'filter-active' : ''}
                onClick={() => setActiveFilter(filter.key)}
              >
                {filter.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Ventures Grid */}
        <div className="row g-4" data-aos="fade-up" data-aos-delay="300">
          {filteredVentures.map((venture) => (
            <div className="col-lg-6 col-md-6" key={venture.id}>
              <div className="venture-card">
                <div className="venture-icon">
                  <i className={`bi ${venture.icon}`}></i>
                </div>
                <div className="venture-content">
                  <span className="category">{venture.category}</span>
                  <h3>{venture.title}</h3>
                  <p>{venture.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Ventures
