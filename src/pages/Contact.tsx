import { motion } from 'framer-motion'
import { useState } from 'react'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Reset form
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    alert('Thank you for your message! We will get back to you soon.')
  }

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      content: '+1 (234) 567-890',
      subtext: 'Mon-Sun, 7am-9pm',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'hello@laundrypro.com',
      subtext: 'We respond within 24 hours',
    },
    {
      icon: MapPin,
      title: 'Address',
      content: '123 Main Street',
      subtext: 'City, State 12345',
    },
    {
      icon: Clock,
      title: 'Hours',
      content: '7:00 AM - 9:00 PM',
      subtext: 'Open 7 days a week',
    },
  ]

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-r from-primary-50 to-primary-100 py-16">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h1>
            <p className="text-lg text-neutral-700 max-w-2xl mx-auto">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="card p-8 text-center"
                >
                  <Icon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                  <h3 className="text-lg font-bold mb-2">{info.title}</h3>
                  <p className="text-neutral-900 font-semibold">{info.content}</p>
                  <p className="text-neutral-600 text-sm mt-1">{info.subtext}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-neutral-50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-8">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-neutral-900 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-primary-600 focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-neutral-900 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-primary-600 focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-neutral-900 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-primary-600 focus:outline-none transition-colors"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-neutral-900 mb-2">
                    Subject
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-primary-600 focus:outline-none transition-colors"
                  >
                    <option value="">Select a subject</option>
                    <option value="booking">Booking Question</option>
                    <option value="feedback">Feedback</option>
                    <option value="complaint">Complaint</option>
                    <option value="partnership">Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-neutral-900 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-primary-600 focus:outline-none transition-colors resize-none"
                    placeholder="Tell us more..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full"
                >
                  Send Message
                </button>
              </form>
            </motion.div>

            {/* Map/Info Section */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="card p-8 bg-white">
                <h3 className="text-2xl font-bold mb-6">Visit Us</h3>
                <div className="bg-neutral-200 rounded-lg h-80 flex items-center justify-center mb-6 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop"
                    alt="Office location"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-neutral-700 mb-4">
                  Visit our office to discuss custom services, bulk orders, or partnerships.
                </p>
                <p className="font-semibold text-neutral-900">123 Main Street</p>
                <p className="text-neutral-600">City, State 12345</p>
              </div>

              <div className="card p-8 bg-primary-50">
                <h3 className="text-xl font-bold mb-4">Quick Response</h3>
                <p className="text-neutral-700 mb-4">
                  We aim to respond to all inquiries within 24 hours during business hours.
                </p>
                <ul className="space-y-2 text-neutral-700">
                  <li>✓ Professional responses</li>
                  <li>✓ Same-day booking confirmation</li>
                  <li>✓ Dedicated support team</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Common Questions</h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                q: 'How do I schedule a pickup?',
                a: 'Visit our booking page, select your preferred date and time, and we will confirm your appointment within 2 hours.',
              },
              {
                q: 'What areas do you service?',
                a: 'We currently service the entire metropolitan area. Check our service map or call us for confirmation.',
              },
              {
                q: 'What is your cancellation policy?',
                a: 'You can cancel or reschedule up to 24 hours before your appointment at no charge.',
              },
              {
                q: 'Do you handle delicate items?',
                a: 'Yes! We have specialized care for delicate fabrics. Let us know during booking.',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="card p-6"
              >
                <h3 className="font-bold text-lg mb-2 text-neutral-900">{item.q}</h3>
                <p className="text-neutral-700">{item.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
