import { Link } from 'react-router-dom'
import { FaLock, FaChartLine, FaMobileAlt, FaShieldAlt, FaArrowRight } from 'react-icons/fa'

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                💳 SecureBank
              </span>
            </div>
            <div className="flex gap-4">
              <Link to="/login" className="text-gray-700 hover:text-blue-600 px-4 py-2 font-medium transition-colors">
                Login
              </Link>
              <Link to="/register" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-all shadow-md hover:shadow-lg">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-100"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
              Banking Made
              <span className="block bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Simple & Secure
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
              Experience the future of banking with our advanced platform. Manage accounts, transfer money, and track transactions all in one secure place.
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/register" className="btn-primary flex items-center gap-2">
                Open Account <FaArrowRight />
              </Link>
              <Link to="/login" className="btn-secondary">
                Sign In
              </Link>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="mt-20">
            <div className="relative mx-auto max-w-5xl">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl blur-2xl opacity-20"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="card">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-800">Total Balance</h3>
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FaChartLine className="text-blue-600" />
                      </div>
                    </div>
                    <p className="text-3xl font-bold text-gray-900">₹1,24,500</p>
                    <p className="text-sm text-green-600 mt-2">+12.5% this month</p>
                  </div>
                  <div className="card">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-800">Accounts</h3>
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <FaMobileAlt className="text-green-600" />
                      </div>
                    </div>
                    <p className="text-3xl font-bold text-gray-900">3</p>
                    <p className="text-sm text-gray-600 mt-2">Active accounts</p>
                  </div>
                  <div className="card">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-800">Transactions</h3>
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <FaShieldAlt className="text-purple-600" />
                      </div>
                    </div>
                    <p className="text-3xl font-bold text-gray-900">48</p>
                    <p className="text-sm text-gray-600 mt-2">This month</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose SecureBank?</h2>
            <p className="text-xl text-gray-600">Everything you need for modern banking</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card text-center hover:scale-105 transition-transform">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <feature.icon className="text-3xl text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-blue-100 mb-8">Join thousands of satisfied customers banking with us</p>
          <Link to="/register" className="inline-flex items-center gap-2 bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
            Create Free Account <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg font-semibold mb-2">💳 SecureBank</p>
          <p className="text-sm">© 2024 SecureBank. All rights reserved.</p>
          <p className="text-xs mt-4 text-gray-500">Secure. Fast. Reliable.</p>
        </div>
      </footer>
    </div>
  )
}

const features = [
  {
    icon: FaLock,
    title: 'Secure',
    description: 'Bank-grade encryption and JWT authentication for maximum security'
  },
  {
    icon: FaChartLine,
    title: 'Track Finances',
    description: 'Real-time balance updates and detailed transaction history'
  },
  {
    icon: FaMobileAlt,
    title: 'Easy Transfers',
    description: 'Send money instantly to any account with just a few clicks'
  },
  {
    icon: FaShieldAlt,
    title: '24/7 Support',
    description: 'Round-the-clock customer support for all your banking needs'
  }
]

export default LandingPage
