import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Gauge, Filter, TrendingUp, Wrench } from 'lucide-react';

export const metadata = {
  title: 'Industrial Filter Press Pumps | Sludge Dewatering Pumps - Pitbull Pumps',
  description: 'Filter press pumps for effective sludge dewatering in wastewater, food processing, and chemical plants. Handles increasing backpressures and decreasing flow rates.',
};

export default function FilterPressPumpsPage() {
  const features = [
    {
      icon: Gauge,
      title: 'Variable Pressure Control',
      description: 'Automatically adapts to increasing backpressure during filtration cycles',
    },
    {
      icon: Filter,
      title: 'Sludge Dewatering',
      description: 'Optimized for filter press applications removing water from slurries',
    },
    {
      icon: TrendingUp,
      title: 'Consistent Performance',
      description: 'Maintains flow as filter press resistance increases',
    },
    {
      icon: Wrench,
      title: 'Low Maintenance',
      description: 'Pneumatic operation eliminates seals and electric motor problems',
    },
  ];

  const models = [
    { model: 'F2C', hp: 'TBD', flow: 'TBD', pressure: 'TBD', solids: 'TBD', weight: 'TBD' },
    { model: 'F2S', hp: 'TBD', flow: 'TBD', pressure: 'TBD', solids: 'TBD', weight: 'TBD' },
    { model: 'F3C', hp: 'TBD', flow: 'TBD', pressure: 'TBD', solids: 'TBD', weight: 'TBD' },
    { model: 'F3S', hp: 'TBD', flow: 'TBD', pressure: 'TBD', solids: 'TBD', weight: 'TBD' },
    { model: 'F4C', hp: 'TBD', flow: 'TBD', pressure: 'TBD', solids: 'TBD', weight: 'TBD' },
    { model: 'F4S', hp: 'TBD', flow: 'TBD', pressure: 'TBD', solids: 'TBD', weight: 'TBD' },
  ];

  const applications = [
    'Wastewater Treatment Plants',
    'Food Processing Facilities',
    'Chemical Manufacturing',
    'Mining Operations',
    'Pharmaceutical Production',
    'Pulp and Paper Mills',
    'Metal Finishing Operations',
    'Sludge Dewatering Systems',
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-bold mb-6">Industrial Filter Press Pumps</h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Filter press pumps are often used in wastewater, food processing, and chemical plants for effective sludge dewatering. 
              Slurries enter the filter press, which passes the mixture through a series of filters to remove water and form slurry 
              "cakes," reducing disposal costs for the resulting water and solid cake. This process is challenging to an industrial 
              pump, since increasing backpressures and decreasing flow rates are produced by the filtration of the slurry through 
              the filter press.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <Image
              src="/images/products/filter-press-pump.jpg"
              alt="Pitbull Filter Press Pump"
              width={600}
              height={600}
              className="rounded-lg shadow-xl"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Optimized for Filter Press Applications</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              The Pitbull filter press pump is specifically designed to handle the unique challenges of dewatering applications. 
              As the filter press fills and resistance increases, our pump automatically adjusts to maintain optimal pressure 
              and flow rates.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Unlike centrifugal pumps that lose efficiency as backpressure increases, Pitbull pneumatic pumps maintain consistent 
              performance throughout the entire filtration cycle. This results in faster cycle times and lower operating costs.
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
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Why Choose Pitbull for Filter Press Pumping?</h2>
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
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Filter Press Pump Advantages</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Handles High Solids Content</h3>
                <p className="text-gray-600">Pumps slurries with up to 5-inch solids without clogging</p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">No Seal Failures</h3>
                <p className="text-gray-600">Eliminates costly downtime from mechanical seal leaks</p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Variable Speed Control</h3>
                <p className="text-gray-600">Simple air pressure adjustment controls pump speed and pressure</p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Abrasion Resistant</h3>
                <p className="text-gray-600">Hardened components withstand abrasive slurries</p>
              </div>
            </div>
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
                  <th className="px-6 py-4 text-left">Max Pressure</th>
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
                    <td className="px-6 py-4 text-gray-700">{model.pressure}</td>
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
          <h2 className="text-3xl font-bold mb-4">Improve Your Dewatering Process</h2>
          <p className="text-xl mb-8 text-red-100">
            Let us help you select the right filter press pump for your application.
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
