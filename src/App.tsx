import React, { useState } from 'react';
import { Check, X, Star, ArrowRight, Menu, X as CloseIcon } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState('monthly');

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="text-2xl font-bold font-[Inter] bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Falcon
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#work" className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors">Projects</a>
                <a href="#pricing" className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors">Pricing</a>
                <a href="#testimonials" className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors">Services</a>
                <a href="#blog" className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors">Blog</a>
                <a href="#faq" className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors">FAQ</a>
              </div>
            </div>

            <div className="hidden md:block">
              <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full font-medium font-[Inter] hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                Book a Free Call!
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-purple-600 p-2"
              >
                {isMenuOpen ? <CloseIcon size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#work" className="block px-3 py-2 text-gray-700 hover:text-purple-600">Projects</a>
              <a href="#pricing" className="block px-3 py-2 text-gray-700 hover:text-purple-600">Pricing</a>
              <a href="#testimonials" className="block px-3 py-2 text-gray-700 hover:text-purple-600">Services</a>
              <a href="#blog" className="block px-3 py-2 text-gray-700 hover:text-purple-600">Blog</a>
              <a href="#faq" className="block px-3 py-2 text-gray-700 hover:text-purple-600">FAQ</a>
              <button className="w-full mt-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full font-medium font-[Inter]">
                Book Free Call!
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-blue-600/10"></div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center bg-orange-500/20 text-orange-300 px-4 py-2 rounded-full text-sm font-medium font-[Inter] mb-8">
            🔥 #all in one subscriptions
          </div>
          
          <div className="space-y-6 mb-12">
            <div className="flex items-center justify-center space-x-4 text-6xl md:text-8xl font-semibold font-[Inter]">
              <span className="text-green-400">✦</span>
              <span className="text-white">BRANDING</span>
              <span className="text-orange-400">✱</span>
            </div>
            
            <div className="flex items-center justify-center space-x-4 text-6xl md:text-8xl font-semibold font-[Inter]">
              <span className="text-black-500 bg-orange-500 text-white px-4 py-2 rounded-lg transform -rotate-2">DESIGN</span>
            </div>
            
            <div className="flex items-center justify-center space-x-4 text-6xl md:text-8xl font-semibold font-[Inter] whitespace-nowrap">
              <span className="text-orange-400">✱</span>
              <span className="text-white">WEB DEVELOPMENT</span>
              <span className="text-green-400">✦</span>
            </div>
          </div>

          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Partner with top designers and developers, or use our services as your own at a lower cost.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-full font-[Inter] text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-3">
              Book a demo
              <span className="text-sm">(friendly tour, not a sales pitch)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-blue-100 text-black-600 px-4 py-2 rounded-full text-sm  font-[Inter] mb-6">
              Our Pricing 
            </div>
            <h2 className="text-4xl md:text-5xl font-medium font-[Inter] text-gray-900 mb-6">
              Flexible Plans Built Carefully<br />
              for your Digital Future.
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Find the right plan to easily trade, earn, and manage your digital assets safely.
            </p>
          </div>

          {/* Billing Toggle */}
          <div className="flex justify-center mb-12">
            <div className="bg-white rounded-full p-1 shadow-lg border border-gray-200">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-8 py-3 rounded-full font-medium font-[Inter] transition-all duration-300 ${
                  billingCycle === 'monthly'
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-8 py-3 rounded-full font-medium font-[Inter] transition-all duration-300 ${
                  billingCycle === 'yearly'
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Yearly
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Services List - Left Side */}
            <div className="md:col-span-1 space-y-8">
              <div>
                <h3 className="text-2xl  font-[Inter] text-gray-900 mb-6">
                  Content Design and Production
                </h3>
                <p className="text-sm text-gray-500 mb-4">(If Complex, we'll recommend a Custom offer.)</p>

                <ul className="space-y-3 text-gray-600">
                  <li>• Social Media Content (If Complex, we'll recommend a Custom offer.)</li>
                  <li>• Scripts and Film Production</li>
                  <li>• Video Editing & Postproduction</li>
                  <li>• CGI Content</li>
                  <li>• Emailer, WhatsApp & CRM Content</li>
                  <li>• AI-Generated Creative Services</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl  font-[Inter] text-gray-900 mb-6">
                  Branding
                </h3>
                <p className="text-sm text-gray-500 mb-4">(If Complex, we'll recommend a Custom offer.)</p>
                <ul className="space-y-3 text-gray-600">
                  <li>• Brand & Campaign Logo Design</li>
                  <li>• Corporate & Brand Identity Kits</li>
                  <li>• Stationery & Internal Collateral</li>
                  <li>• 3D Product Renders</li>
                  <li>• Packaging & Product Labelling</li>
                  <li>• Sales & Marketing Collateral</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl  font-[Inter] text-gray-900 mb-6">
                  Web and Development
                </h3>
                <p className="text-sm text-gray-500 mb-4">(If Complex, we'll recommend a Custom offer.)</p>
                <ul className="space-y-3 text-gray-600">
                  <li>• Website & App UI/UX Design</li>
                  <li>• Website SEO</li>
                  <li>• CRM and Feature Implementation</li>
                  <li>• AI and Chatbot Implementation</li>
                </ul>
              </div>
            </div>

            {/* Growth Plan - Center */}
<div className="md:col-span-1">
  <div className="bg-white rounded-3xl shadow-xl border-2 border-purple-200 p-8 relative transform hover:scale-105 transition-all duration-300">
    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
      <span className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full text-sm font-medium font-[Inter]">
        Most Popular
      </span>
    </div>
    <div className="text-center mb-8">
      <h3 className="text-2xl  font-[Inter] text-gray-900 mb-4">Growth Plan</h3>
<div className="mb-4">
  {billingCycle === 'yearly' ? (
    <>
      <span className="text-5xl  font-[Inter] text-gray-900">
        ₹479,999
      </span>
      <span className=" text-gray-600 ml-1 font-[Inter] ">
        / Yearly
      </span>
    </>
  ) : (
    <>
      <span className="text-5xl  font-[Inter] text-gray-900">
        ₹49,999
      </span>
      <span className="text-gray-600 ml-2 font-[Inter]">
        / Per Month
      </span>
    </>
  )}
</div>
      <div className="text-gray-600">
        <span className="font-semibold font-[Inter]">20 Hours</span> ₹{billingCycle === 'monthly' ? '2500' : '2000'}/hr
      </div>
      <p className="text-sm text-gray-500 mt-2">
        20 hours equals 20 credits for a {billingCycle === 'monthly' ? 'month' : 'year'}.<br />
        Each credit is worth 1 hour.
      </p>
      {billingCycle === 'yearly' && (
  <div className="mt-2">
    <span className="text-3xl font-[Inter] text-gray-900 block">
      ₹39,999
      <span className="text-gray-600 ml-1 font-[Inter] text-sm ">/ Per Month</span>
    </span>
  </div>
)}
    </div>
    <div className="mb-8">
      <h4 className="font-semibold font-[Inter] text-gray-900 mb-4">Features</h4>
      <ul className="space-y-3">
        <li className="flex items-center gap-3">
          <Check className="w-5 h-5 text-green-500" />
          <span className="text-gray-700">2 Requests at a time</span>
        </li>
        <li className="flex items-center gap-3">
          <Check className="w-5 h-5 text-green-500" />
          <span className="text-gray-700">2 Meetings</span>
        </li>
        <li className="flex items-center gap-3">
          <Check className="w-5 h-5 text-green-500" />
          <span className="text-gray-700">Endless Stock Photos</span>
        </li>
        <li className="flex items-center gap-3">
          <Check className="w-5 h-5 text-green-500" />
          <span className="text-gray-700">48-Hour Delivery</span>
        </li>
        <li className="flex items-center gap-3">
          <Check className="w-5 h-5 text-green-500" />
          <span className="text-gray-700">Product Manager</span>
        </li>
      </ul>
    </div>
    {/* Yearly Exclusive Features */}
    {billingCycle === 'yearly' && (
      <div className="text-sm text-green-600 mt-2 font-[Inter]">
    Billed yearly (save 20%)
      <div className="mt-6 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl opacity-10"></div>
        <div className="relative p-6 bg-white rounded-2xl border-2 border-transparent bg-clip-padding shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl -m-0.5 -z-10"></div>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full">
              <Star className="w-5 h-5 text-white" />
            </div>
            <h5 className="font-bold font-[Inter] text-gray-900 text-lg">Yearly Plan Exclusive</h5>
          </div>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <div className="mt-1">
                <Check className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-gray-700 font-medium font-[Inter]">5 hours strategic review and consultancy per month</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1">
                <Check className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-gray-700 font-medium font-[Inter]">Access to all AI automation tools (ORM, flow, recruitment and future)</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1">
                <Check className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-gray-700 font-medium font-[Inter]">Access to prepaid media credit line</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1">
                <Check className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-gray-700 font-medium font-[Inter]">Access to industry's top marketing professionals for consulting on hourly charge basis</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1">
                <Check className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-gray-700 font-medium font-[Inter]">Access to specialist AI prompt engineer with paid subscriptions to all top Gen AI models</span>
            </li>
          </ul>
        </div>
      </div>
    </div>)}
    <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-2xl font-semibold font-[Inter] text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 mt-8">
      Get Started
    </button>
  </div>
</div>
            {/* Custom Plan - Right */}
            <div className="md:col-span-1">
              <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-8 h-full">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-[Inter] text-gray-900 mb-4">Custom Plan</h3>
                  <div className="mb-4">
                    <span className="text-3xl  font-[Inter] text-gray-900">Flexible Plans for every Business</span>
                  </div>  
                </div>

                <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-2xl font-semibold font-[Inter] text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 mb-8">
                  Get Started
                </button>

                <div>
                  <h4 className="font-semibold font-[Inter] text-gray-900 mb-4">What we do not offer</h4>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <X className="w-5 h-5 text-red-500" />
                      <span className="text-gray-700">Rotoscoping</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <X className="w-5 h-5 text-red-500" />
                      <span className="text-gray-700">Motion Tracking</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <X className="w-5 h-5 text-red-500" />
                      <span className="text-gray-700">Audio Editing and Sonic Branding</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <X className="w-5 h-5 text-red-500" />
                      <span className="text-gray-700">Complex 2D</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <X className="w-5 h-5 text-red-500" />
                      <span className="text-gray-700">Complex Animation</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <X className="w-5 h-5 text-red-500" />
                      <span className="text-gray-700">AutoCAD</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
<section className="py-20 px-4 bg-gradient-to-br from-blue-50 to-purple-50">        
  <div className="max-w-6xl mx-auto">
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl  font-[Inter] text-gray-900 mb-4">
        Comparison ⚡<br />
        Reasons to Choose Us.
      </h2>
    </div>

    <div className="grid md:grid-cols-2 gap-8">
      {/* Other Agency */}
      <div className="bg-white rounded-3xl shadow-lg p-8">
        <h3 className="text-2xl font-semibold font-[Inter] text-gray-900 mb-8 text-center">Other Agency</h3>
        <ul className="space-y-4">
          <li className="flex items-center gap-4">
            <Check className="w-6 h-6 text-green-500 flex-shrink-0" />
            <span className="text-gray-700">Professional team</span>
          </li>
          <li className="flex items-center gap-4">
            <X className="w-6 h-6 text-red-500 flex-shrink-0" />
            <span className="text-gray-700">Outdated growth strategies</span>
          </li>
          <li className="flex items-center gap-4">
            <X className="w-6 h-6 text-red-500 flex-shrink-0" />
            <span className="text-gray-700">One time deal.</span>
          </li>
          <li className="flex items-center gap-4">
            <X className="w-6 h-6 text-red-500 flex-shrink-0" />
            <span className="text-gray-700">Limited service</span>
          </li>
          <li className="flex items-center gap-4">
            <X className="w-6 h-6 text-red-500 flex-shrink-0" />
            <span className="text-gray-700">Dedicated project manager</span>
          </li>
          <li className="flex items-center gap-4">
            <Check className="w-6 h-6 text-green-500 flex-shrink-0" />
            <span className="text-gray-700">Same-day response time</span>
          </li>
          <li className="flex items-center gap-4">
            <X className="w-6 h-6 text-red-500 flex-shrink-0" />
            <span className="text-gray-700">Weekly updates and monthly reports</span>
          </li>
        </ul>
      </div>

      {/* Falcon Agency */}
      <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-3xl shadow-xl p-8 border-2 border-purple-200">
        <h3 className="text-2xl font-semibold font-[Inter] text-gray-900 mb-8 text-center">
          <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Falcon</span> Agency
        </h3>
        <ul className="space-y-4">
          <li className="flex items-center gap-4">
            <Check className="w-6 h-6 text-green-500 flex-shrink-0" />
            <span className="text-gray-700">Professional team</span>
          </li>
          <li className="flex items-center gap-4">
            <Check className="w-6 h-6 text-green-500 flex-shrink-0" />
            <span className="text-gray-700">Up-to-date growth planning strategies</span>
          </li>
          <li className="flex items-center gap-4">
            <Check className="w-6 h-6 text-green-500 flex-shrink-0" />
            <span className="text-gray-700">Multiple service with industry expert</span>
          </li>
          <li className="flex items-center gap-4">
            <Check className="w-6 h-6 text-green-500 flex-shrink-0" />
            <span className="text-gray-700">Dedicated project manager</span>
          </li>
          <li className="flex items-center gap-4">
            <Check className="w-6 h-6 text-green-500 flex-shrink-0" />
            <span className="text-gray-700">Same-day response time</span>
          </li>
          <li className="flex items-center gap-4">
            <Check className="w-6 h-6 text-green-500 flex-shrink-0" />
            <span className="text-gray-700">Weekly updates and monthly reports</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-3xl font-bold font-[Inter] bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-4">
            Falcon
          </div>
          <p className="text-gray-400 mb-8">
            Partner with top designers and developers for your digital future.
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-sm text-gray-500">
            © 2024 Falcon Agency. All rights reserved.
          </div>
        </div>
      </footer>
      </div>
  );
}

export default App;