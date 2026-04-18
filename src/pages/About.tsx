import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Heart, Target, Users } from 'lucide-react'

export default function About() {
  const team = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
    },
    {
      name: 'Michael Chen',
      role: 'Operations Manager',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Customer Care Lead',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
    },
    {
      name: 'David Thompson',
      role: 'Quality Assurance',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop',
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About LaundryPro</h1>
            <p className="text-lg text-neutral-700 max-w-2xl mx-auto">
              Revolutionizing laundry service with premium care and convenience
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop"
                alt="Our story"
                className="rounded-lg shadow-lg"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-neutral-700 mb-4 leading-relaxed">
                LaundryPro was founded in 2020 by Sarah Johnson, a busy professional tired of spending her weekends doing laundry. What started as a simple idea has grown into the most trusted laundry service in the city.
              </p>
              <p className="text-neutral-700 mb-4 leading-relaxed">
                We believe everyone deserves more time for the things that matter. By handling your laundry with expert care, we help you focus on your career, family, and passions.
              </p>
              <p className="text-neutral-700 leading-relaxed">
                Today, we serve thousands of satisfied customers and continue to expand our services to make laundry care more accessible and convenient than ever before.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-neutral-50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card p-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <Target className="w-12 h-12 text-primary-600" />
                <h3 className="text-2xl font-bold">Our Mission</h3>
              </div>
              <p className="text-neutral-700 leading-relaxed">
                To provide premium laundry services that save time, reduce stress, and deliver exceptional results for our customers. We&apos;re committed to sustainability, quality, and exceptional customer care.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="card p-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <Heart className="w-12 h-12 text-primary-600" />
                <h3 className="text-2xl font-bold">Our Vision</h3>
              </div>
              <p className="text-neutral-700 leading-relaxed">
                To become the most trusted and convenient laundry service provider, known for our commitment to quality, innovation, and customer satisfaction.
              </p>
            </motion.div>
          </div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3 className="text-2xl font-bold mb-8">Our Core Values</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { title: 'Quality', desc: 'Excellence in every service' },
                { title: 'Reliability', desc: 'Always on time, every time' },
                { title: 'Care', desc: 'Treating clothes like our own' },
                { title: 'Integrity', desc: 'Transparent and honest service' },
              ].map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="card p-6"
                >
                  <h4 className="font-bold text-lg mb-2">{value.title}</h4>
                  <p className="text-neutral-600">{value.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-lg text-neutral-600">
              Dedicated professionals committed to your laundry care
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card overflow-hidden"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-neutral-600">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '5,000+', label: 'Happy Customers' },
              { number: '50,000+', label: 'Loads Cleaned' },
              { number: '4.9/5', label: 'Average Rating' },
              { number: '99.2%', label: 'On-Time Delivery' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <p className="text-primary-100">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Community</h2>
            <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
              Experience the LaundryPro difference today
            </p>
            <Link to="/booking" className="btn-primary">
              Book Your Service
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
