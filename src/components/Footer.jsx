const Footer = () => {
  const socialLinks = [
    { icon: 'bi-facebook', url: 'https://www.facebook.com/share/1Hpaxpteg3/', label: 'Facebook' },
    { icon: 'bi-instagram', url: 'https://www.instagram.com/noshebutt1', label: 'Instagram' },
    { icon: 'bi-linkedin', url: 'https://ae.linkedin.com/in/noshe-butt-67821441', label: 'LinkedIn' }
  ]

  const currentYear = new Date().getFullYear()

  return (
    <footer id="footer" className="footer">
      <div className="container">
        <div className="copyright text-center">
          <p>
            &copy; <span>Copyright</span>{' '}
            <strong className="px-1 sitename">Noshee Butt</strong>{' '}
            <span>All Rights Reserved {currentYear}</span>
          </p>
        </div>

        <div className="social-links d-flex justify-content-center">
          {socialLinks.map((link, index) => (
            <a href={link.url} key={index} aria-label={link.label}>
              <i className={`bi ${link.icon}`}></i>
            </a>
          ))}
        </div>

      </div>
    </footer>
  )
}

export default Footer
