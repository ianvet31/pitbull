import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Settings, Lightbulb, Target, Users } from 'lucide-react';

export const metadata = {
  title: 'Custom Pumps - Industrial Pumping Solutions - Pitbull Pumps',
  description: 'Pitbull Industrial Pumps offers custom solutions to the toughest industrial pumping problems with extreme solids and trash capacity.',
};

export default function CustomPumpsPage() {
  const capabilities = [
    {
      icon: Settings,
      title: 'Custom Engineering',
      description: 'Specialized pump designs for unique applications and extreme conditions',
    },
    {
      icon: Target,
      title: 'Problem Solving',
      description: 'Solutions for applications where standard pumps have failed',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Creative approaches to challenging pumping requirements',
    },
    {
      icon: Users,
      title: 'Expert Consultation',
      description: 'Work directly with our engineering team to develop optimal solutions',
    },
  ];

  const customFeatures = [
    'Extra-large solids handling capacity (up to 8" diameter)',
    'Special materials for extreme corrosion resistance',
    'High-temperature applications beyond standard limits',
    'Ultra-high flow rates or extreme pressures',
    'Hazardous area compliance (Class I Div 1 & 2)',
    'Submersible designs for deep pit applications',
    'Portable/trailer-mounted configurations',
    'Custom automation and control systems',
  ];

  const successStories = [
    {
      title: 'Mining Dewatering',
      challenge: 'Needed to pump highly abrasive slurry with rocks up to 6 inches',
      solution: 'Custom-engineered pump with hardened impeller and oversized inlet',
    },
    {
      title: 'Chemical Processing',
      challenge: 'Required pump for extremely corrosive acid at elevated temperatures',
      solution: 'Specialized materials and seal-less design for maximum reliability',
    },
    {
      title: 'Food Processing',
      challenge: 'High-solids content with stringy materials causing constant clogs',
      solution: 'Modified impeller design with self-cleaning features',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-bold mb-6">Custom Industrial Pumps</h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              At Pitbull Pumps, we excel in solving the industry's most challenging pump applications, including solids handling, 
              abrasives, explosive-proof environments, and high use applications. We also go beyond our standard product line to 
              provide custom industrial pumps for your unique pumping challenges. If your application requires extreme solids and 
              trash capacity, special materials, or unique configurations, we can engineer a solution.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-16">
        {/* Capabilities Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-4 text-gray-900">Custom Engineering Capabilities</h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            When standard pumps can't handle your application, Pitbull's engineering team designs custom solutions 
            tailored to your specific requirements.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {capabilities.map((capability, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                  <capability.icon className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2 text-gray-900">{capability.title}</h3>
                <p className="text-gray-600 text-sm">{capability.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Process Section */}
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-12 mb-20">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Our Custom Design Process</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">
                1
              </div>
              <h3 className="font-semibold text-lg mb-2 text-gray-900">Consultation</h3>
              <p className="text-gray-600">
                We discuss your application in detail, understanding the challenges and requirements that standard pumps can't meet.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">
                2
              </div>
              <h3 className="font-semibold text-lg mb-2 text-gray-900">Engineering</h3>
              <p className="text-gray-600">
                Our team designs a custom solution, selecting materials, sizing components, and optimizing for your specific conditions.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">
                3
              </div>
              <h3 className="font-semibold text-lg mb-2 text-gray-900">Delivery & Support</h3>
              <p className="text-gray-600">
                We manufacture, test, and deliver your custom pump with ongoing support to ensure optimal performance.
              </p>
            </div>
          </div>
        </div>

        {/* Custom Features */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Custom Features Available</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {customFeatures.map((feature, index) => (
              <div key={index} className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Success Stories */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Custom Solutions in Action</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-red-600 transition-colors">
                <h3 className="font-semibold text-xl mb-3 text-red-600">{story.title}</h3>
                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-1">Challenge:</p>
                  <p className="text-gray-600 text-sm">{story.challenge}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-1">Solution:</p>
                  <p className="text-gray-600 text-sm">{story.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Applications Section */}
        <div className="bg-gray-50 rounded-2xl p-12 mb-20">
          <h2 className="text-3xl font-bold mb-6 text-gray-900 text-center">When to Consider Custom Pumps</h2>
          <div className="max-w-3xl mx-auto">
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-red-600 mr-3 text-xl">•</span>
                <span className="text-gray-700">Standard pumps have repeatedly failed in your application</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-600 mr-3 text-xl">•</span>
                <span className="text-gray-700">You need to handle solids larger than 5 inches in diameter</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-600 mr-3 text-xl">•</span>
                <span className="text-gray-700">Your fluid is extremely corrosive or abrasive</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-600 mr-3 text-xl">•</span>
                <span className="text-gray-700">You require specialized certifications or compliance</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-600 mr-3 text-xl">•</span>
                <span className="text-gray-700">Your installation has unique space or configuration constraints</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-600 mr-3 text-xl">•</span>
                <span className="text-gray-700">You need extreme flow rates, pressures, or temperatures</span>
              </li>
            </ul>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Have a Challenging Pump Application?</h2>
          <p className="text-xl mb-8 text-red-100">
            Let's discuss how we can engineer a custom solution for your unique requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact-us"
              className="px-8 py-4 bg-white text-red-600 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
            >
              Contact Our Engineers
            </Link>
            <Link 
              href="/products"
              className="px-8 py-4 bg-red-800 text-white rounded-lg hover:bg-red-900 transition-colors font-semibold"
            >
              View Standard Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
