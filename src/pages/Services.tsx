import { motion } from 'framer-motion'
import { Sparkles, Droplet, Zap, Clock, Shield, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Services() {
  const detailedServices = [
    {
      icon: Sparkles,
      title: 'Wash & Fold',
      description: 'Our most popular service for everyday clothing',
      details: 'We carefully wash, dry, and fold your clothes using premium detergents and gentle handling techniques.',
      price: '$25 per load',
    },
    {
      icon: Droplet,
      title: 'Dry Cleaning',
      description: 'Expert care for delicate and premium garments',
      details: 'Professional dry cleaning for suits, dresses, coats, and other delicate items that need special attention.',
      price: '$15 per item',
    },
    {
      icon: Zap,
      title: 'Ironing',
      description: 'Perfect pressing for formal wear',
      details: 'Expert ironing service for shirts, pants, dresses, and other garments to achieve that crisp, professional look.',
      price: '$5 per item',
    },
    {
      icon: Clock,
      title: 'Express Service',
      description: 'Same-day laundry for urgent needs',
      details: 'Need your clothes back quickly? Our express service provides 24-hour turnaround for most items.',
      price: '$35 per load',
    },
    {
      icon: Shield,
      title: 'Stain Removal',
      description: 'Professional treatment for stubborn stains',
      details: 'Our experts use specialized techniques and solutions to safely remove even the toughest stains.',
      price: '$5 per item',
    },
    {
      icon: Truck,
      title: 'Bulk Orders',
      description: 'Perfect for events and special occasions',
      details: 'Large volume laundry service with special discounts. Great for corporate events, weddings, and more.',
      price: 'Custom pricing',
    },
  ]

  const pricingTable = [
    { service: 'Basic Wash & Fold', price: '$25', per: 'per load (up to 5 lbs)' },
    { service: 'Standard Wash & Fold', price: '$45', per: 'per load (up to 15 lbs)' },
    { service: 'Dry Cleaning', price: '$15', per: 'per item' },
    { service: 'Ironing Service', price: '$5', per: 'per item' },
    { service: 'Express Service', price: '$35', per: 'per load (24-hour return)' },
    { service: 'Stain Removal', price: '$5', per: 'per item' },
    { service: 'Bulk Orders', price: 'Custom', per: 'starting at 50 lbs' },
    { service: 'Subscription Plans', price: '15%', per: 'discount on all services' },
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
            <p className="text-lg text-neutral-700 max-w-2xl mx-auto">
              Comprehensive laundry solutions tailored to your needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {detailedServices.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="card p-8 hover:scale-105 transition-transform"
                >
                  <Icon className="w-14 h-14 text-primary-600 mb-6" />
                  <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                  <p className="text-neutral-600 mb-4 font-medium">{service.description}</p>
                  <p className="text-neutral-700 mb-4">{service.details}</p>
                  <div className="text-primary-600 font-bold">{service.price}</div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="py-20 bg-neutral-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Pricing Details</h2>
            <p className="text-lg text-neutral-600">
              Transparent pricing with no hidden fees
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="card overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-primary-600 text-white">
                    <th className="px-6 py-4 text-left font-bold">Service</th>
                    <th className="px-6 py-4 text-right font-bold">Price</th>
                    <th className="px-6 py-4 text-left font-bold">Per</th>
                  </tr>
                </thead>
                <tbody>
                  {pricingTable.map((row, index) => (
                    <tr
                      key={index}
                      className={`border-t border-neutral-200 ${
                        index % 2 === 0 ? 'bg-white' : 'bg-neutral-50'
                      }`}
                    >
                      <td className="px-6 py-4 font-medium text-neutral-900">
                        {row.service}
                      </td>
                      <td className="px-6 py-4 text-right text-primary-600 font-bold">
                        {row.price}
                      </td>
                      <td className="px-6 py-4 text-neutral-600">{row.per}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose LaundryPro?</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Expert Care', desc: 'Professional handling of all fabric types' },
              { title: 'Fast Turnaround', desc: 'Express service available 24/7' },
              { title: 'Free Pickup & Delivery', desc: 'Convenient service at your door' },
              { title: 'Quality Guarantee', desc: 'Satisfaction guaranteed or your money back' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                  ✓
                </div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-neutral-600 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Experience LaundryPro?</h2>
            <Link to="/booking" className="bg-white text-primary-600 px-8 py-3 font-semibold rounded-lg hover:bg-primary-50 transition-colors inline-block">
              Book Your Service
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
