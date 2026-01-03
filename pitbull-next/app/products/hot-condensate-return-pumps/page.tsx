import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Flame, Droplets, Gauge, Zap } from 'lucide-react';

export const metadata = {
  title: 'Hot Condensate Return Pumps | Industrial Condensate Pumps - Pitbull Pumps',
  description: 'Specialized pumps for returning hot condensate to boilers. Handles high temperatures up to 350°F with reliable pneumatic operation.',
};

export default function CondensatePumpsPage() {
  const features = [
    {
      icon: Flame,
      title: 'High Temperature',
      description: 'Handles condensate up to 350°F without cavitation or vapor lock',
    },
    {
      icon: Droplets,
      title: 'Flash Steam Recovery',
      description: 'Recovers energy from flash steam, improving boiler efficiency',
    },
    {
      icon: Gauge,
      title: 'No NPSH Required',
      description: 'Eliminates net positive suction head problems common with centrifugal pumps',
    },
    {
      icon: Zap,
      title: 'Reliable Operation',
      description: 'Pneumatic design withstands harsh conditions without mechanical failures',
    },
  ];

  const models = [
    { model: 'C2C', hp: 'TBD', flow: 'TBD', head: 'TBD', temp: '350°F', weight: 'TBD' },
    { model: 'C2S', hp: 'TBD', flow: 'TBD', head: 'TBD', temp: '350°F', weight: 'TBD' },
    { model: 'C3C', hp: 'TBD', flow: 'TBD', head: 'TBD', temp: '350°F', weight: 'TBD' },
    { model: 'C3S', hp: 'TBD', flow: 'TBD', head: 'TBD', temp: '350°F', weight: 'TBD' },
    { model: 'C4C', hp: 'TBD', flow: 'TBD', head: 'TBD', temp: '350°F', weight: 'TBD' },
    { model: 'C4S', hp: 'TBD', flow: 'TBD', head: 'TBD', temp: '350°F', weight: 'TBD' },
  ];

  const benefits = [
    {
      title: 'Energy Savings',
      description: 'Returns hot condensate to boiler, reducing fuel costs and water treatment expenses',
    },
    {
      title: 'Reduced Maintenance',
      description: 'No mechanical seals, motors, or packing to maintain or replace',
    },
    {
      title: 'Handles Flash Steam',
      description: 'Designed to pump condensate that flashes to steam without vapor lock',
    },
    {
      title: 'Corrosion Resistant',
      description: 'Available in stainless steel for corrosive condensate applications',
    },
    {
      title: 'Simple Installation',
      description: 'No electrical connections required, just compressed air supply',
    },
    {
      title: 'Automatic Operation',
      description: 'Float or level controls provide hands-free condensate removal',
    },
  ];

  const applications = [
    'Power Generation Facilities',
    'Industrial Steam Systems',
    'Paper and Pulp Mills',
    'Chemical Processing Plants',
    'Food Processing Operations',
    'Textile Manufacturing',
    'District Heating Systems',
    'Manufacturing Plants with Boilers',
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-bold mb-6">Hot Condensate Return Pumps</h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Efficiently return hot condensate to your boiler system with Pitbull's specialized condensate return pumps. 
              Designed to handle temperatures up to 350°F, our pneumatic pumps eliminate common problems like cavitation, 
              vapor lock, and mechanical seal failures that plague traditional electric condensate pumps. Recover valuable 
              energy and reduce water treatment costs while ensuring reliable, maintenance-free operation.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <Image
              src="/images/products/condensate-pump.jpg"
              alt="Pitbull Condensate Return Pump"
              width={600}
              height={600}
              className="rounded-lg shadow-xl"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Maximize Boiler Efficiency</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Hot condensate contains significant thermal energy that should be returned to your boiler rather than wasted. 
              Every 10°F increase in boiler feedwater temperature can improve fuel efficiency by 1%. By returning 200°F 
              condensate instead of using 50°F makeup water, you can achieve substantial energy savings.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Pitbull condensate pumps use compressed air instead of electricity, eliminating motor burnout and mechanical 
              seal failures. The pumps handle flash steam without cavitation or vapor lock, ensuring reliable performance 
              in the harsh conditions typical of condensate return applications.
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
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Condensate Pump Features</h2>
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

        {/* Benefits Section */}
        <div className="bg-gray-50 rounded-2xl p-12 mb-20">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Benefits of Condensate Recovery</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-2 flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-sm ml-7">{benefit.description}</p>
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
                  <th className="px-6 py-4 text-left">Max Temp</th>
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
                    <td className="px-6 py-4 text-gray-700">{model.temp}</td>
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
          <h2 className="text-3xl font-bold mb-4">Reduce Your Boiler Operating Costs</h2>
          <p className="text-xl mb-8 text-red-100">
            Contact us to discuss your condensate recovery system and start saving energy today.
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
