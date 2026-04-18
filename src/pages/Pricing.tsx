import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Pricing() {
  const plans = [
    {
      name: 'Basic',
      price: '$25',
      period: 'per load',
      description: 'Perfect for getting started',
      highlighted: false,
      features: [
        { text: 'Up to 5 lbs laundry', included: true },
        { text: 'Wash & Fold', included: true },
        { text: 'Free pickup & delivery', included: true },
        { text: 'Basic care', included: true },
        { text: 'Express service', included: false },
        { text: 'Stain removal', included: false },
        { text: '24/7 support', included: false },
      ],
    },
    {
      name: 'Standard',
      price: '$45',
      period: 'per load',
      description: 'Most popular choice',
      highlighted: true,
      features: [
        { text: 'Up to 15 lbs laundry', included: true },
        { text: 'Wash & Fold + Dry Cleaning', included: true },
        { text: 'Free pickup & delivery', included: true },
        { text: 'Premium care', included: true },
        { text: 'Stain removal included', included: true },
        { text: 'Priority service', included: true },
        { text: '24/7 support', included: false },
      ],
    },
    {
      name: 'Premium',
      price: '$75',
      period: 'per load',
      description: 'Ultimate care & convenience',
      highlighted: false,
      features: [
        { text: 'Unlimited weight', included: true },
        { text: 'All Standard features', included: true },
        { text: 'Free pickup & delivery', included: true },
        { text: 'White-glove service', included: true },
        { text: 'Express 24-hour turnaround', included: true },
        { text: 'Premium care & handling', included: true },
        { text: '24/7 dedicated support', included: true },
      ],
    },
  ]

  const subscriptionPlans = [
    {
      name: 'Monthly Subscription',
      description: 'Automatic monthly service with ongoing savings',
      savings: '15% discount',
      features: ['4 loads per month', 'Automatic scheduling', 'Flexible pause/cancel', 'Priority support'],
    },
    {
      name: 'Quarterly Plan',
      description: 'Bulk service for professionals and families',
      savings: '20% discount',
      features: ['12 loads per quarter', 'Flexible scheduling', 'Premium care included', 'Dedicated support'],
    },
    {
      name: 'Annual Plan',
      description: 'Maximum savings with year-round laundry care',
      savings: '25% discount',
      features: ['50+ loads per year', 'Unlimited scheduling', 'VIP treatment', 'Concierge service'],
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h1>
            <p className="text-lg text-neutral-700 max-w-2xl mx-auto">
              No hidden fees. Choose the plan that works for you
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Pricing Plans */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`card p-8 flex flex-col ${
                  plan.highlighted ? 'ring-2 ring-primary-600 scale-105 shadow-xl' : ''
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute top-0 right-0 bg-primary-600 text-white px-4 py-1 rounded-bl-lg text-sm font-bold">
                    Most Popular
                  </div>
                )}

                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-neutral-600 text-sm mb-6">{plan.description}</p>

                <div className="mb-8">
                  <span className="text-5xl font-bold text-primary-600">{plan.price}</span>
                  <span className="text-neutral-600 ml-2">{plan.period}</span>
                </div>

                <Link
                  to="/booking"
                  className={`py-3 px-6 font-semibold rounded-lg transition-colors text-center mb-8 ${
                    plan.highlighted
                      ? 'bg-primary-600 text-white hover:bg-primary-700'
                      : 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50'
                  }`}
                >
                  Choose Plan
                </Link>

                <div className="space-y-4 flex-grow">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      ) : (
                        <X className="w-5 h-5 text-neutral-300 flex-shrink-0 mt-0.5" />
                      )}
                      <span
                        className={feature.included ? 'text-neutral-900' : 'text-neutral-400'}
                      >
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription Plans */}
      <section className="py-20 bg-neutral-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Subscription Plans</h2>
            <p className="text-lg text-neutral-600">
              Save even more with our recurring service plans
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {subscriptionPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-8"
              >
                <div className="mb-4">
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-neutral-600 text-sm mb-3">{plan.description}</p>
                  <div className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-bold inline-block">
                    {plan.savings}
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-primary-600" />
                      <span className="text-neutral-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/booking"
                  className="block w-full bg-primary-600 text-white py-3 px-6 font-semibold rounded-lg hover:bg-primary-700 transition-colors text-center"
                >
                  Subscribe Now
                </Link>
              </motion.div>
            ))}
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                q: 'What is included in the Basic plan?',
                a: 'The Basic plan includes wash & fold service for up to 5 lbs, free pickup and delivery, and basic care handling.',
              },
              {
                q: 'Can I pause my subscription?',
                a: 'Yes! You can pause or cancel your subscription anytime without penalty or additional fees.',
              },
              {
                q: 'Do you offer same-day service?',
                a: 'Yes, our Express service provides 24-hour turnaround. Additional charges apply.',
              },
              {
                q: 'Are there any hidden fees?',
                a: 'No! We believe in transparent pricing. All prices quoted are final with no surprises.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept all major credit cards, digital wallets, and bank transfers.',
              },
              {
                q: 'How do subscriptions work?',
                a: 'Subscriptions provide automatic service on your chosen schedule with discounted rates.',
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

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Start Your Laundry Journey Today</h2>
            <Link to="/booking" className="bg-white text-primary-600 px-8 py-3 font-semibold rounded-lg hover:bg-primary-50 transition-colors inline-block">
              Get Started
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
