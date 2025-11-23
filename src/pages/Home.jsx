import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: "Real-Time Inventory",
      description: "Track stock levels, sales, and orders with live updates across all your channels."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
      ),
      title: "Smart Low-Stock Alerts",
      description: "Automated notifications when inventory runs low. Never miss a sale again."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "Multi-Vendor Management",
      description: "Manage multiple vendors, suppliers, and locations from a single dashboard."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: "Sales & Revenue Analytics",
      description: "Deep insights into your sales performance, revenue trends, and profit margins."
    }
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "$29",
      period: "/month",
      description: "Perfect for small businesses",
      features: ["Up to 100 products", "Basic analytics", "Email support", "1 vendor account"],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Professional",
      price: "$79",
      period: "/month",
      description: "Best for growing businesses",
      features: ["Unlimited products", "Advanced analytics", "Priority support", "Up to 5 vendors", "API access"],
      cta: "Start Free Trial",
      popular: true
    },
    {
      name: "Enterprise",
      price: "$199",
      period: "/month",
      description: "For large organizations",
      features: ["Unlimited everything", "Custom analytics", "24/7 phone support", "Unlimited vendors", "Dedicated manager"],
      cta: "Contact Sales",
      popular: false
    }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "E-commerce Manager",
      company: "TechGadgets Inc",
      content: "InventoryPro transformed how we manage our 10,000+ SKUs. The real-time alerts alone saved us from 15+ stockouts last quarter.",
      avatar: "SC"
    },
    {
      name: "Marcus Rodriguez",
      role: "Operations Director",
      company: "Global Supplies Co",
      content: "The multi-vendor management feature is a game-changer. We've reduced inventory costs by 30% since switching to InventoryPro.",
      avatar: "MR"
    },
    {
      name: "Jessica Williams",
      role: "Founder & CEO",
      company: "Boutique Retail",
      content: "As a small business, the analytics helped us identify our top-performing products. Revenue is up 45% in 6 months!",
      avatar: "JW"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900 to-gray-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/10 backdrop-blur-lg border-b border-amber-500/20 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-red-600 to-amber-500 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <span className="text-xl font-bold text-amber-50">InventoryPro</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-amber-200 hover:text-amber-50 transition-colors duration-200">Features</a>
              <a href="#pricing" className="text-amber-200 hover:text-amber-50 transition-colors duration-200">Pricing</a>
              <a href="#about" className="text-amber-200 hover:text-amber-50 transition-colors duration-200">About</a>
            </div>

            <div className="flex items-center space-x-4">
              <button 
                onClick={() => navigate('/login')}
                className="text-amber-200 hover:text-amber-50 transition-colors duration-200"
              >
                Login
              </button>
              <button 
                onClick={() => navigate('/signup')}
                className="bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-700 hover:to-amber-600 text-amber-50 px-6 py-2 rounded-xl transition-all duration-200 transform hover:scale-105"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl lg:text-6xl font-bold text-amber-50 leading-tight">
                Smart Inventory Automation For Modern Vendors
              </h1>
              <p className="text-xl text-amber-200/80 leading-relaxed">
                Track products, manage stock, and scale your business with real-time insights and powerful analytics.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => navigate('/signup')}
                  className="bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-700 hover:to-amber-600 text-amber-50 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-200 transform hover:scale-105 shadow-lg shadow-red-900/30"
                >
                  Get Started Free
                </button>
                <button className="bg-white/10 hover:bg-white/20 text-amber-50 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-200 border border-amber-500/30 hover:border-amber-500/50">
                  View Dashboard Demo
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-amber-500/20 shadow-2xl">
                <div className="bg-amber-500/20 rounded-xl p-6 h-80 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-red-600 to-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <p className="text-amber-200 text-lg font-semibold">Dashboard Preview</p>
                    <p className="text-amber-200/60 text-sm mt-2">Real-time inventory management interface</p>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-red-500/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-amber-500/20 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-amber-50 mb-4">Powerful Features</h2>
            <p className="text-xl text-amber-200/60 max-w-2xl mx-auto">
              Everything you need to manage your inventory efficiently and scale your business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-amber-500/20 hover:border-amber-500/40 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-red-900/20 group"
              >
                <div className="w-14 h-14 bg-gradient-to-r from-red-600 to-amber-500 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <div className="text-white">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-amber-50 mb-3">{feature.title}</h3>
                <p className="text-amber-200/70 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Side-by-Side Sections */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-amber-50">Manage Your Entire Inventory in One Place</h2>
              <p className="text-lg text-amber-200/70 leading-relaxed">
                Centralize all your inventory operations with our powerful platform designed for modern businesses.
              </p>
              <ul className="space-y-4">
                {["Manage unlimited products", "Track live analytics", "Secure cloud storage", "Seamless syncing across devices"].map((item, index) => (
                  <li key={index} className="flex items-center space-x-3 text-amber-200">
                    <div className="w-6 h-6 bg-amber-500/20 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-amber-500/20 h-80 flex items-center justify-center">
              <div className="text-center text-amber-200/60">
                <div className="w-20 h-20 bg-amber-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
                  </svg>
                </div>
                <p className="text-lg font-semibold">Inventory Management Interface</p>
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-amber-500/20 h-80 flex items-center justify-center order-2 lg:order-1">
              <div className="text-center text-amber-200/60">
                <div className="w-20 h-20 bg-red-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <p className="text-lg font-semibold">Advanced Analytics Dashboard</p>
              </div>
            </div>
            <div className="space-y-6 order-1 lg:order-2">
              <h2 className="text-4xl font-bold text-amber-50">Advanced Analytics & Insights</h2>
              <p className="text-lg text-amber-200/70 leading-relaxed">
                Make data-driven decisions with comprehensive analytics and real-time business insights.
              </p>
              <ul className="space-y-4">
                {["Real-time sales tracking", "Inventory forecasting", "Revenue analytics", "Custom reporting"].map((item, index) => (
                  <li key={index} className="flex items-center space-x-3 text-amber-200">
                    <div className="w-6 h-6 bg-red-500/20 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-amber-50 mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-amber-200/60 max-w-2xl mx-auto">
              Choose the plan that works best for your business. All plans include core features.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div 
                key={index}
                className={`bg-white/10 backdrop-blur-lg rounded-2xl p-8 border transition-all duration-300 transform hover:scale-105 ${
                  plan.popular 
                    ? 'border-amber-500/40 shadow-2xl shadow-amber-900/20 relative' 
                    : 'border-amber-500/20'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-red-600 to-amber-500 text-amber-50 px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-amber-50 mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center mb-4">
                    <span className="text-4xl font-bold text-amber-50">{plan.price}</span>
                    <span className="text-amber-200/60 ml-1">{plan.period}</span>
                  </div>
                  <p className="text-amber-200/60">{plan.description}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3 text-amber-200">
                      <svg className="w-4 h-4 text-amber-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => navigate('/signup')}
                  className={`w-full py-3 rounded-xl font-semibold transition-all duration-200 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-red-600 to-amber-500 text-amber-50 hover:from-red-700 hover:to-amber-600 transform hover:scale-105'
                      : 'bg-white/10 text-amber-50 hover:bg-white/20 border border-amber-500/30'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-amber-50 mb-4">Trusted by Vendors Worldwide</h2>
            <p className="text-xl text-amber-200/60 max-w-2xl mx-auto">
              See what our customers are saying about InventoryPro
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-amber-500/20 hover:border-amber-500/40 transition-all duration-300"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-red-600 to-amber-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">{testimonial.avatar}</span>
                  </div>
                  <div>
                    <h4 className="text-amber-50 font-semibold">{testimonial.name}</h4>
                    <p className="text-amber-200/60 text-sm">{testimonial.role}</p>
                    <p className="text-amber-400 text-sm">{testimonial.company}</p>
                  </div>
                </div>
                <p className="text-amber-200/80 leading-relaxed">"{testimonial.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white/5 border-t border-amber-500/20 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-red-600 to-amber-500 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <span className="text-xl font-bold text-amber-50">InventoryPro</span>
              </div>
              <p className="text-amber-200/60 text-sm">
                Smart inventory management for modern businesses.
              </p>
            </div>

            <div>
              <h4 className="text-amber-50 font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                {['Features', 'Pricing', 'Integrations', 'Updates'].map((item, index) => (
                  <li key={index}>
                    <a href="#" className="text-amber-200/60 hover:text-amber-50 transition-colors duration-200 text-sm">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-amber-50 font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                {['About', 'Blog', 'Careers', 'Contact'].map((item, index) => (
                  <li key={index}>
                    <a href="#" className="text-amber-200/60 hover:text-amber-50 transition-colors duration-200 text-sm">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-amber-50 font-semibold mb-4">Support</h4>
              <ul className="space-y-2">
                {['Help Center', 'Documentation', 'API Status', 'Community'].map((item, index) => (
                  <li key={index}>
                    <a href="#" className="text-amber-200/60 hover:text-amber-50 transition-colors duration-200 text-sm">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-amber-500/20 mt-8 pt-8 text-center">
            <p className="text-amber-200/40 text-sm">
              © {new Date().getFullYear()} InventoryPro. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;