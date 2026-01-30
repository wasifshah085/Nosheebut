import { useState, useEffect } from 'react'

const Header = () => {
  const [mobileNavActive, setMobileNavActive] = useState(false)
  const [activeLink, setActiveLink] = useState('#hero')

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]')
      const scrollPosition = window.scrollY + 200

      sections.forEach(section => {
        const sectionTop = section.offsetTop
        const sectionHeight = section.offsetHeight
        const sectionId = '#' + section.getAttribute('id')

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveLink(sectionId)
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMobileNavActive(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const navLinks = [
    { href: '#hero', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#expertise', label: 'Expertise' },
    { href: '#journey', label: 'Journey' },
    { href: '#ventures', label: 'Ventures' },
    { href: '#services', label: 'What I Do' },
    { href: '#contact', label: 'Contact' }
  ]

  const socialLinks = [
    { icon: 'bi-facebook', url: 'https://www.facebook.com/share/1Hpaxpteg3/', label: 'Facebook' },
    { icon: 'bi-instagram', url: 'https://www.instagram.com/noshebutt1', label: 'Instagram' },
    { icon: 'bi-linkedin', url: 'https://ae.linkedin.com/in/noshe-butt-67821441', label: 'LinkedIn' }
  ]

  return (
    <header id="header" className="header d-flex align-items-center sticky-top">
      <div className="header-container container-fluid container-xl position-relative d-flex align-items-center justify-content-between">

        <a href="/" className="logo d-flex align-items-center me-auto me-xl-0">
          <h1 className="sitename">Noshee Butt</h1>
        </a>

        <nav id="navmenu" className={`navmenu ${mobileNavActive ? 'mobile-nav-active' : ''}`}>
          <ul>
            {navLinks.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={activeLink === link.href ? 'active' : ''}
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <i
            className={`mobile-nav-toggle d-xl-none bi ${mobileNavActive ? 'bi-x' : 'bi-list'}`}
            onClick={() => setMobileNavActive(!mobileNavActive)}
          ></i>
        </nav>

        <div className="header-social-links">
          {socialLinks.map(link => (
            <a key={link.icon} href={link.url} aria-label={link.label}>
              <i className={`bi ${link.icon}`}></i>
            </a>
          ))}
        </div>

      </div>
    </header>
  )
}

export default Header
