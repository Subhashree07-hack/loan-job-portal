import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home,
  CreditCard,
  Shield,
  Briefcase,
  User,
  LogOut,
  Menu,
  X,
  ChevronDown,
  FileText
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)

  const navItems = [
    { name: 'Dashboard', path: '/', icon: Home },

    {
      name: 'Loans',
      path: '/loans',
      icon: CreditCard,
      submenu: [
        { name: 'Bank Loans', path: '/loans/bank' },
        { name: 'Education Loans', path: '/loans/education' },
        { name: 'Gold Loans', path: '/loans/gold' },
        { name: 'Home Loans', path: '/loans/home' },
        { name: 'Vehicle Loans', path: '/loans/vehicle' },
        { name: 'Personal Loans', path: '/loans/personal' },
        { name: 'Business Loans', path: '/loans/business' },
        { name: 'Credit Card', path: '/loans/credit-card' }
      ]
    },

    {
      name: 'Insurance',
      path: '/insurance',
      icon: Shield,
      submenu: [
        { name: 'Medical', path: '/insurance/medical' },
        { name: 'Disability', path: '/insurance/disability' },
        { name: 'Senior Citizen', path: '/insurance/senior' }
      ]
    },

    {
      name: 'Jobs',
      path: '/jobs',
      icon: Briefcase,
      submenu: [
        { name: 'Gov Jobs', path: '/jobs/government' },
        { name: 'UPSC Application', path: '/jobs/upsc-apply' },
        { name: 'TNPSC Application', path: '/jobs/tnpsc-apply' },
        { name: 'IT Jobs', path: '/jobs/it' },
        { name: 'Previous Papers', path: '/jobs/previous-year' }
      ]
    },

    { name: 'Applications', path: '/applications', icon: FileText }
  ]

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  if (!user && location.pathname !== '/login' && location.pathname !== '/register') {
    return null
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-blue-600 to-blue-800 shadow-md">

      <div className="max-w-7xl mx-auto px-3">

        {/* HEADER */}
        <div className="flex items-center justify-between h-12">

          {/* LOGO */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-md flex items-center justify-center">
              <span className="text-blue-700 font-bold">L</span>
            </div>
            <span className="text-white font-semibold text-sm sm:text-base">
              LoanPortal
            </span>
          </Link>

          {/* DESKTOP MENU */}
          {user && (
            <div className="hidden lg:flex items-center space-x-1">

              {navItems.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >

                  <Link
                    to={item.path}
                    className={`flex items-center space-x-1 px-3 py-1 rounded-md text-sm text-white hover:bg-white/20 ${
                      location.pathname === item.path ? 'bg-white/20' : ''
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span className="font-semibold">{item.name}</span>
                    {item.submenu && <ChevronDown className="w-3 h-3" />}
                  </Link>

                  {/* DROPDOWN */}
                  <AnimatePresence>
                    {item.submenu && activeDropdown === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-lg py-2"
                      >
                        {item.submenu.map((sub) => (
                          <Link
                            key={sub.name}
                            to={sub.path}
                            onClick={() => setActiveDropdown(null)} // FIX
                            className="block px-3 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-semibold"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              ))}

            </div>
          )}

          {/* USER */}
          {user && (
            <div className="hidden lg:flex items-center space-x-3 text-white text-sm">

              <User className="w-4 h-4" />
              <span className="truncate max-w-[120px]">
                {user.email || user.phoneNumber}
              </span>

              <button
                onClick={handleLogout}
                className="flex items-center space-x-1 bg-white/20 px-2 py-1 rounded-md hover:bg-white/30"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>

            </div>
          )}

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white"
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>

        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && user && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-white"
          >
            <div className="p-3 space-y-2">

              {navItems.map((item) => (
                <div key={item.name}>
                  <Link
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center space-x-2 p-2 rounded text-gray-700 font-semibold"
                  >
                    <item.icon className="w-4 h-4 text-blue-600" />
                    <span>{item.name}</span>
                  </Link>

                  {item.submenu && (
                    <div className="ml-6">
                      {item.submenu.map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.path}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block py-1 text-sm text-gray-600 font-medium"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <button
                onClick={handleLogout}
                className="w-full text-left p-2 text-red-600"
              >
                Logout
              </button>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  )
}

export default Navbar