import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Droplet, Sparkles, Zap, Star } from 'lucide-react'

export default function Home() {
  const services = [
    {
      icon: Sparkles,
      title: 'Wash & Fold',
      description: 'Professional washing and folding service for everyday clothes',
    },
    {
      icon: Droplet,
      title: 'Dry Cleaning',
      description: 'Expert dry cleaning for delicate and premium garments',
    },
    {
      icon: Zap,
      title: 'Ironing',
      description: 'Crisp and perfect ironing for all your formal wear',
    },
    {
      icon: Sparkles,
      title: 'Express Service',
      description: 'Same-day laundry service for urgent needs',
    },
  ]

  const steps = [
    {
      number: '1',
      title: 'Schedule Pickup',
      description: 'Book a time that works best for you through our website or app',
    },
    {
      number: '2',
      title: 'We Collect',
      description: 'Our friendly team picks up your laundry right from your door',
    },
    {
      number: '3',
      title: 'Expert Care & Delivery',
      description: 'We process with care and deliver fresh, clean clothes back to you',
    },
  ]

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Business Owner',
      text: 'LaundryPro has saved me hours every week. The quality is exceptional!',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Professional',
      text: 'Best laundry service I\'ve used. Always on time and perfectly done.',
      rating: 5,
    },
    {
      name: 'Emma Williams',
      role: 'Parent',
      text: 'Reliable, affordable, and my clothes come back looking brand new!',
      rating: 5,
    },
  ]

  const pricingPlans = [
    {
      name: 'Basic',
      price: '$25',
      description: 'Perfect for occasional needs',
      features: ['Up to 5 lbs', 'Wash & Fold', 'Free delivery', 'Basic care'],
    },
    {
      name: 'Standard',
      price: '$45',
      description: 'Most popular plan',
      features: ['Up to 15 lbs', 'All Basic features', 'Priority service', 'Stain removal'],
      highlighted: true,
    },
    {
      name: 'Premium',
      price: '$75',
      description: 'For the ultimate care',
      features: ['Unlimited weight', 'Dry cleaning included', 'Express turnaround', '24/7 support'],
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-50 to-primary-100 py-20 md:py-32">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-neutral-900">
                Premium Laundry Service at Your Doorstep
              </h1>
              <p className="text-lg text-neutral-700 mb-8">
                Skip the laundry hassle. We pick up, clean with care, and deliver pristine clothes right back to you.
              </p>
              <Link to="/booking" className="btn-primary inline-block">
                Book Your First Service
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl h-80 flex items-center justify-center overflow-hidden">
                <div className="relative w-full h-full">
                  <img
                    src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=500&fit=crop"
                    alt="Laundry service"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              We offer comprehensive laundry solutions for all your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="card p-6"
                >
                  <Icon className="w-12 h-12 text-primary-600 mb-4" />
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-neutral-600">{service.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-neutral-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Three simple steps to clean, fresh clothes
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                    {step.number}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-neutral-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Choose the plan that fits your laundry needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`card p-8 ${
                  plan.highlighted ? 'ring-2 ring-primary-600 scale-105' : ''
                }`}
              >
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-neutral-600 mb-4">{plan.description}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-primary-600">{plan.price}</span>
                  <span className="text-neutral-600">/load</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-neutral-700">
                      <span className="w-2 h-2 bg-primary-600 rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/booking"
                  className={`block text-center py-3 font-semibold rounded-lg transition-colors ${
                    plan.highlighted
                      ? 'bg-primary-600 text-white hover:bg-primary-700'
                      : 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50'
                  }`}
                >
                  Get Started
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-neutral-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Join thousands of satisfied customers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-6"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-neutral-700 mb-4">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-neutral-900">{testimonial.name}</p>
                  <p className="text-sm text-neutral-600">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-lg mb-8 text-primary-100 max-w-2xl mx-auto">
              Book your first laundry service today and experience the difference
            </p>
            <Link to="/booking" className="bg-white text-primary-600 px-8 py-3 font-semibold rounded-lg hover:bg-primary-50 transition-colors inline-block">
              Book Now
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
