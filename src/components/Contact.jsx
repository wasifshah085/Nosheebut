import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [status, setStatus] = useState({ type: '', message: '' })
  const [loading, setLoading] = useState(false)

  // TODO: Replace with your Web3Forms access key
  // Get your free access key at: https://web3forms.com/
  const WEB3FORMS_ACCESS_KEY = 'YOUR_ACCESS_KEY_HERE'

  const contactInfo = [
    { icon: 'bi-envelope-at', value: 'nosheenkouser17@yahoo.com', href: 'mailto:nosheenkouser17@yahoo.com' },
    { icon: 'bi-telephone', value: '+92 323 0411919 (PK)', href: 'tel:+923230411919' },
    { icon: 'bi-geo-alt', value: 'Lahore, Pakistan', href: null }
  ]

  const inquiryTypes = [
    'Business Collaboration',
    'Media Inquiry',
    'Speaking Engagement',
    'Wings Initiative',
    'General Inquiry'
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus({ type: '', message: '' })

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          from_name: 'Noshee Butt Portfolio',
        })
      })

      const result = await response.json()

      if (result.success) {
        setStatus({
          type: 'success',
          message: 'Your message has been sent successfully. Thank you!'
        })
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus({
          type: 'error',
          message: 'Something went wrong. Please try again later.'
        })
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message: 'Failed to send message. Please check your connection and try again.'
      })
    } finally {
      setLoading(false)
      // Clear status after 5 seconds
      setTimeout(() => setStatus({ type: '', message: '' }), 5000)
    }
  }

  return (
    <section id="contact" className="contact section light-background">
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row g-5">

          {/* Contact Info */}
          <div className="col-lg-6">
            <div className="content" data-aos="fade-up" data-aos-delay="200">
              <div className="section-category mb-3">Contact</div>
              <h2 className="display-5 mb-4">Let's Connect & Create Impact Together</h2>
              <p className="lead mb-4">
                Whether you're interested in collaboration, media inquiries, business opportunities,
                or joining one of my initiatives, I'd love to hear from you.
              </p>

              <div className="contact-info mt-5">
                {contactInfo.map((info, index) => (
                  <div className="info-item d-flex mb-3" key={index}>
                    <i className={`bi ${info.icon} me-3`}></i>
                    {info.href ? (
                      <a href={info.href}>{info.value}</a>
                    ) : (
                      <span>{info.value}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-6">
            <div className="contact-form card" data-aos="fade-up" data-aos-delay="300">
              <div className="card-body p-4 p-lg-5">
                <form onSubmit={handleSubmit}>
                  <div className="row gy-4">

                    <div className="col-12">
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <select
                        name="subject"
                        className="form-control"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>Select Inquiry Type</option>
                        {inquiryTypes.map((type, index) => (
                          <option value={type} key={index}>{type}</option>
                        ))}
                      </select>
                    </div>

                    <div className="col-12">
                      <textarea
                        name="message"
                        className="form-control"
                        rows="6"
                        placeholder="Your Message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>

                    <div className="col-12 text-center">
                      {loading && <div className="loading d-block">Sending...</div>}
                      {status.type === 'error' && (
                        <div className="error-message d-block">{status.message}</div>
                      )}
                      {status.type === 'success' && (
                        <div className="sent-message d-block">{status.message}</div>
                      )}

                      <button type="submit" className="btn btn-submit w-100" disabled={loading}>
                        {loading ? 'Sending...' : 'Send Message'}
                      </button>
                    </div>

                  </div>
                </form>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact
