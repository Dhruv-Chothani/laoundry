import { motion } from 'framer-motion'
import { useState } from 'react'
import { Calendar, Clock, MapPin, Shirt } from 'lucide-react'

export default function Booking() {
  const [step, setStep] = useState(1)
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    service: 'standard',
    date: '',
    time: '',
    notes: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setBookingData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Booking submitted:', bookingData)
    alert('Thank you for booking! We will confirm your appointment shortly.')
    setStep(1)
    setBookingData({
      name: '',
      email: '',
      phone: '',
      address: '',
      service: 'standard',
      date: '',
      time: '',
      notes: '',
    })
  }

  const services = [
    {
      id: 'basic',
      name: 'Basic Wash & Fold',
      price: '$25',
      description: 'Up to 5 lbs, perfect for getting started',
    },
    {
      id: 'standard',
      name: 'Standard Service',
      price: '$45',
      description: 'Up to 15 lbs, most popular option',
      highlighted: true,
    },
    {
      id: 'premium',
      name: 'Premium Service',
      price: '$75',
      description: 'Unlimited weight, white-glove service',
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Book Your Service</h1>
            <p className="text-lg text-neutral-700 max-w-2xl mx-auto">
              Quick and easy booking in just a few steps
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20 bg-white">
        <div className="container max-w-2xl">
          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex justify-between mb-4">
              {[1, 2, 3].map((s) => (
                <motion.div
                  key={s}
                  className={`text-center flex-1 ${
                    s <= step ? 'opacity-100' : 'opacity-50'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-2 transition-colors ${
                      s < step
                        ? 'bg-green-500 text-white'
                        : s === step
                          ? 'bg-primary-600 text-white'
                          : 'bg-neutral-200 text-neutral-600'
                    }`}
                  >
                    {s < step ? '✓' : s}
                  </div>
                  <p className="text-sm font-medium text-neutral-700">
                    {s === 1 && 'Service'}
                    {s === 2 && 'Details'}
                    {s === 3 && 'Confirm'}
                  </p>
                </motion.div>
              ))}
            </div>
            <div className="h-1 bg-neutral-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: `${(step / 3) * 100}%` }}
                transition={{ duration: 0.3 }}
                className="h-full bg-primary-600"
              />
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Step 1: Service Selection */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h2 className="text-2xl font-bold mb-8">Select Your Service</h2>

                <div className="space-y-4 mb-8">
                  {services.map((svc) => (
                    <motion.label
                      key={svc.id}
                      className={`card p-6 cursor-pointer transition-all ${
                        bookingData.service === svc.id
                          ? 'ring-2 ring-primary-600'
                          : ''
                      } ${svc.highlighted ? 'border-primary-200' : ''}`}
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-start gap-4">
                        <input
                          type="radio"
                          name="service"
                          value={svc.id}
                          checked={bookingData.service === svc.id}
                          onChange={handleChange}
                          className="w-5 h-5 mt-1 cursor-pointer"
                        />
                        <div className="flex-grow">
                          <h3 className="font-bold text-lg flex items-center gap-2">
                            <Shirt className="w-5 h-5 text-primary-600" />
                            {svc.name}
                          </h3>
                          <p className="text-neutral-600 text-sm">{svc.description}</p>
                        </div>
                        <div className="text-primary-600 font-bold text-lg">
                          {svc.price}
                        </div>
                      </div>
                      {svc.highlighted && (
                        <div className="mt-3 text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded w-fit font-semibold">
                          Most Popular
                        </div>
                      )}
                    </motion.label>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="btn-primary w-full"
                >
                  Continue
                </button>
              </motion.div>
            )}

            {/* Step 2: Personal Details & Schedule */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h2 className="text-2xl font-bold mb-8">Your Details</h2>

                <div className="space-y-6 mb-8">
                  <div>
                    <label className="block text-sm font-semibold text-neutral-900 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={bookingData.name}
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
                        value={bookingData.email}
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
                        value={bookingData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-primary-600 focus:outline-none transition-colors"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-neutral-900 mb-2">
                      <MapPin className="w-4 h-4 inline mr-2" />
                      Pickup Address
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={bookingData.address}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-primary-600 focus:outline-none transition-colors"
                      placeholder="123 Main St, City, State 12345"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-neutral-900 mb-2">
                        <Calendar className="w-4 h-4 inline mr-2" />
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        name="date"
                        value={bookingData.date}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-primary-600 focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-neutral-900 mb-2">
                        <Clock className="w-4 h-4 inline mr-2" />
                        Preferred Time
                      </label>
                      <select
                        name="time"
                        value={bookingData.time}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-primary-600 focus:outline-none transition-colors"
                      >
                        <option value="">Select time</option>
                        <option value="morning">Morning (7am-12pm)</option>
                        <option value="afternoon">Afternoon (12pm-5pm)</option>
                        <option value="evening">Evening (5pm-9pm)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-neutral-900 mb-2">
                      Special Instructions (Optional)
                    </label>
                    <textarea
                      name="notes"
                      value={bookingData.notes}
                      onChange={handleChange}
                      rows={3}
                      className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-primary-600 focus:outline-none transition-colors resize-none"
                      placeholder="Any special care instructions for your clothes?"
                    />
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="btn-outline flex-1"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="btn-primary flex-1"
                  >
                    Review
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Confirmation */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h2 className="text-2xl font-bold mb-8">Confirm Your Booking</h2>

                <div className="card p-8 mb-8 space-y-6">
                  <div className="pb-6 border-b border-neutral-200">
                    <p className="text-neutral-600 text-sm mb-1">Service Selected</p>
                    <p className="text-xl font-bold text-neutral-900">
                      {services.find(s => s.id === bookingData.service)?.name}
                    </p>
                    <p className="text-primary-600 font-bold">
                      {services.find(s => s.id === bookingData.service)?.price}
                    </p>
                  </div>

                  <div className="pb-6 border-b border-neutral-200">
                    <p className="text-neutral-600 text-sm mb-1">Contact Information</p>
                    <p className="font-semibold text-neutral-900">{bookingData.name}</p>
                    <p className="text-neutral-700">{bookingData.email}</p>
                    <p className="text-neutral-700">{bookingData.phone}</p>
                  </div>

                  <div className="pb-6 border-b border-neutral-200">
                    <p className="text-neutral-600 text-sm mb-1">Pickup Address</p>
                    <p className="font-semibold text-neutral-900">{bookingData.address}</p>
                  </div>

                  <div>
                    <p className="text-neutral-600 text-sm mb-1">Scheduled for</p>
                    <p className="font-semibold text-neutral-900">
                      {bookingData.date} - {bookingData.time}
                    </p>
                  </div>

                  {bookingData.notes && (
                    <div className="pb-6 border-t border-neutral-200 pt-6">
                      <p className="text-neutral-600 text-sm mb-1">Special Instructions</p>
                      <p className="text-neutral-900">{bookingData.notes}</p>
                    </div>
                  )}
                </div>

                <div className="bg-primary-50 border-l-4 border-primary-600 p-4 mb-8 rounded">
                  <p className="text-sm text-neutral-700">
                    <strong>Next Steps:</strong> We will confirm your booking within 1 hour and send you a confirmation email.
                  </p>
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="btn-outline flex-1"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="btn-primary flex-1"
                  >
                    Complete Booking
                  </button>
                </div>
              </motion.div>
            )}
          </form>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-neutral-50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Easy to Book',
                description: 'Book in minutes with our simple 3-step process',
              },
              {
                title: 'Flexible Scheduling',
                description: 'Choose the time that works best for you',
              },
              {
                title: 'Instant Confirmation',
                description: 'Get confirmed within 1 hour of booking',
              },
            ].map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-8 text-center"
              >
                <div className="text-4xl font-bold text-primary-600 mb-4">
                  {index + 1}
                </div>
                <h3 className="font-bold text-lg mb-2">{info.title}</h3>
                <p className="text-neutral-600">{info.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
