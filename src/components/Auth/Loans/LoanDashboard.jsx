import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Home, 
  GraduationCap, 
  Gem, 
  Car, 
  Wallet, 
  Building2, 
  CreditCard,
  Landmark,
  Calculator,
  CheckCircle
} from 'lucide-react'

const LoanDashboard = () => {
  const loanTypes = [
    {
      name: 'Home Loan',
      icon: Home,
      path: '/loans/home',
      description: 'Finance your dream home with competitive interest rates',
      features: ['Up to ₹5 Cr', '8.5% interest', '30 years tenure'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Education Loan',
      icon: GraduationCap,
      path: '/loans/education',
      description: 'Invest in your future with education financing',
      features: ['Domestic & Abroad', 'No collateral up to ₹7.5L', 'Moratorium period'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      name: 'Gold Loan',
      icon: Gem,
      path: '/loans/gold',
      description: 'Quick loans against your gold jewelry',
      features: ['Instant approval', '24-hour disbursal', 'Minimal documentation'],
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      name: 'Two-Wheeler Loan',
      icon: Car,
      path: '/loans/vehicle',
      description: 'Get your dream bike or scooter financed easily',
      features: ['100% on-road funding', 'Quick approval', 'Flexible EMI'],
      color: 'from-green-500 to-green-600'
    },
    {
      name: 'Personal Loan',
      icon: Wallet,
      path: '/loans/personal',
      description: 'Unsecured loans for all your personal needs',
      features: ['No collateral', 'Quick disbursal', 'Minimal documents'],
      color: 'from-pink-500 to-pink-600'
    },
    {
      name: 'Business Loan',
      icon: Building2,
      path: '/loans/business',
      description: 'Fuel your business growth with commercial loans',
      features: ['Working capital', 'Equipment finance', 'Expansion loans'],
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      name: 'Car Loan',
      icon: Car,
      path: '/loans/vehicle',
      description: 'Drive home your dream car today',
      features: ['New & used cars', 'Up to 100% funding', '7 years tenure'],
      color: 'from-teal-500 to-teal-600'
    },
    {
      name: 'Credit Card',
      icon: CreditCard,
      path: '/loans/credit-card',
      description: 'Apply for credit cards with exclusive benefits',
      features: ['Reward points', 'Cashback offers', 'Travel benefits'],
      color: 'from-red-500 to-red-600'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 mb-4">
          <Landmark className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Loan Services
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Choose from our wide range of loan products designed to meet your financial needs. 
          Quick approval, competitive rates, and hassle-free processing.
        </p>
      </motion.div>

      {/* Loan Types Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
      >
        {loanTypes.map((loan) => (
          <motion.div key={loan.name} variants={itemVariants}>
            <Link
              to={loan.path}
              className="card block h-full hover:scale-105 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${loan.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <loan.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{loan.name}</h3>
              <p className="text-sm text-gray-600 mb-4">{loan.description}</p>
              <ul className="space-y-2">
                {loan.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm text-gray-500">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <span className="text-blue-600 font-semibold text-sm group-hover:text-blue-700">
                  Apply Now →
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* EMI Calculator Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card bg-gradient-to-r from-gray-50 to-blue-50 border border-blue-100"
      >
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
              <Calculator className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800">EMI Calculator</h3>
              <p className="text-sm text-gray-600">Calculate your monthly EMI instantly</p>
            </div>
          </div>
          <button className="btn-primary">
            Calculate EMI
          </button>
        </div>
      </motion.div>
    </div>
  )
}

export default LoanDashboard
