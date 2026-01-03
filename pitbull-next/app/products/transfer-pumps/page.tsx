import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Wrench, Droplets, Shield, Zap } from 'lucide-react';

export const metadata = {
  title: 'Pneumatic Transfer Pumps | Industrial Transfer Pumps - Pitbull Pumps',
  description: 'Our pneumatic, explosion-proof transfer pumps easily handle constant use with difficult fluids such as abrasives, debris, or corrosive chemicals.',
};

export default function TransferPumpsPage() {
  const features = [
    {
      icon: Shield,
      title: 'Explosion-Proof',
      description: 'Pneumatic operation eliminates electrical hazards in hazardous environments',
    },
    {
      icon: Droplets,
      title: 'Handles Difficult Fluids',
      description: 'Designed for abrasives, stringy materials, large solids, slurries, and corrosives',
    },
    {
      icon: Wrench,
      title: 'Simple Design',
      description: 'Uses compressed air with no seals, motors, or diaphragms to fail',
    },
    {
      icon: Zap,
      title: 'Continuous Operation',
      description: 'Keeps pumping when centrifugal and diaphragm pumps fail',
    },
  ];

  const models = [
    { model: 'T2C', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', weight: 'TBD' },
    { model: 'T2S', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', weight: 'TBD' },
    { model: 'T3C', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', weight: 'TBD' },
    { model: 'T3S', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', weight: 'TBD' },
    { model: 'T4C', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', weight: 'TBD' },
    { model: 'T4S', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', weight: 'TBD' },
  ];

  const applications = [
    'Chemical and Petrochemical Plants',
    'Oil and Gas Industry',
    'Mining Operations',
    'Food Processing',
    'Automotive Manufacturing',
    'General Industrial',
    'Wastewater Treatment',
    'Metal Finishing',
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-bold mb-6">Pneumatic Transfer Pumps</h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Industrial transfer pump applications often require heavy or constant use or handling abrasives, stringy materials, 
              large solids, slurries and corrosives. Under these strenuous conditions, centrifugal pumps or diaphragm pumps require 
              frequent maintenance due to wear and failure from seals, motors, diaphragms, component fatigue or clogging. The Pitbull 
              pneumatic transfer pump's simple design using compressed air keeps it pumping when other pumps fail.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <Image
              src="/images/products/transfer-pump.jpg"
              alt="Pitbull Pneumatic Transfer Pump"
              width={600}
              height={600}
              className="rounded-lg shadow-xl"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Built for the Toughest Conditions</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Our pneumatic transfer pumps are engineered to handle the most demanding industrial applications. With no electrical 
              components, they're ideal for hazardous environments where explosion-proof equipment is required.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              The simple air-operated design eliminates common failure points found in electric pumps. No seals to leak, no motors 
              to burn out, and no diaphragms to rupture. Just reliable, continuous pumping performance.
            </p>
            <Link 
              href="/contact-us"
              className="inline-flex items-center px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Request a Quote
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Key Features & Benefits</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                  <feature.icon className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Models Table */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Available Models</h2>
          <div className="overflow-x-auto bg-gray-50 rounded-lg shadow">
            <table className="w-full">
              <thead className="bg-red-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Model</th>
                  <th className="px-6 py-4 text-left">Power</th>
                  <th className="px-6 py-4 text-left">Flow Rate</th>
                  <th className="px-6 py-4 text-left">Max Head</th>
                  <th className="px-6 py-4 text-left">Solids</th>
                  <th className="px-6 py-4 text-left">Weight</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {models.map((model, index) => (
                  <tr key={index} className="hover:bg-gray-100 transition-colors">
                    <td className="px-6 py-4 font-semibold text-red-600">{model.model}</td>
                    <td className="px-6 py-4 text-gray-700">{model.hp}</td>
                    <td className="px-6 py-4 text-gray-700">{model.flow}</td>
                    <td className="px-6 py-4 text-gray-700">{model.head}</td>
                    <td className="px-6 py-4 text-gray-700">{model.solids}</td>
                    <td className="px-6 py-4 text-gray-700">{model.weight}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Applications */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Ideal Applications</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {applications.map((app, index) => (
              <div key={index} className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                <span className="text-gray-700">{app}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Upgrade Your Transfer Pumps?</h2>
          <p className="text-xl mb-8 text-red-100">
            Contact our team to discuss your specific application and get a custom quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact-us"
              className="px-8 py-4 bg-white text-red-600 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
            >
              Contact Us
            </Link>
            <Link 
              href="/resources"
              className="px-8 py-4 bg-red-800 text-white rounded-lg hover:bg-red-900 transition-colors font-semibold"
            >
              View Resources
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
