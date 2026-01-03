import Link from 'next/link';
import { CheckCircle, FileText } from 'lucide-react';

export const metadata = {
  title: 'General Industrial Applications | Pitbull Pumps',
  description: 'Industrial pumps for various environments. Handles sludge, debris, chemicals, abrasives, and caustic materials.',
};

export default function GeneralIndustrialPage() {
  const applications = [
    'Food processing',
    'Acid sludge transfer',
    'Aggregate washing',
    'API gravity separators',
    'Carbide slurries',
    'Constant flow systems, dual pump, water based',
    'Distillers',
    'Dry pipe, transfer',
    'Elevator and loading dock sump dewatering',
    'Filter press feed',
    'Floating debris',
    'Floc',
    'Groundwater',
    'Heavy abrasives',
    'Higher flow rate replacement pump',
    'Hot condensate return',
    'Hot soapstone service',
    'Lapping compound circulation',
    'Large and stringy materials',
    'Low NPSH available services',
    'Mill scale',
    'Overflow catch tanks, explosion-proof areas',
    'Paint scum',
    'Parts washer service',
    'Plate and frame filter press service',
    'Porcelain coating lines',
    'Precoated filter press applications',
    'Raw sewage',
    'Run off oil sumps',
    'Sand',
    'Self priming (transfer)',
    'Separator services',
    'Shear sensitive compounds such as latex, various polymers, precipitates',
    'Shear sensitive transfer of live fish or other organisms',
    'Silt',
    'Skimmer',
    'Slop oils',
    'Slurries',
    'Solids',
    'Solvents',
    'Steam tunnel sumps',
    'Tank pump out',
    'Thin film distillers, evaporators',
    'Tramp oil',
    'Variable head applications (variable consistency sludge)',
    'Viscous services',
    'Waste and trash (rags, plastic bags, rubber gloves, wire ties)',
    'Waste water from engine cleaning machines',
    'Water with toluene',
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-10 border-b-4 border-[#dd191d] border-b-4 border-[#dd191d] border-b border-gray-200">
        <div className="container mx-auto px-6">
          <h1 className="text-3xl font-bold mb-2 uppercase tracking-wide">Industry Applications: General Industrial</h1>
          <p className="text-base text-gray-200">
            Versatile pumps for diverse industrial environments
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-10 border-b border-gray-200">
        <div className="max-w-4xl mb-10">
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Pitbull Pumps provides solutions for common industrial pump applications in various industrial environments.{' '}
              <Link href="/products" className="text-red-600 hover:text-red-700">
                Industrial pumps
              </Link>{' '}
              are required to handle a wide range of applications including pumping sludge, debris, chemicals, abrasives, and caustic materials. Pitbull Pumps were{' '}
              <Link href="/technology" className="text-red-600 hover:text-red-700">
                designed
              </Link>{' '}
              as a unique and simple solution to the frequent failures of centrifugal and diaphragm pumps operating in harsh industrial pump applications.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Consisting of a hollow chamber and two check valves, debris and solids move freely through its wide internal passages without clogging. Since the wetted internal surfaces consist only of 2 check valves, chemical and abrasives resistance is another benefit of the Pitbull Pump's innovative approach.
            </p>
          </div>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-6 uppercase text-gray-900">
            What Typical Industrial Pump Applications Can Pitbull Pumps Handle?
          </h2>
          <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
            {applications.map((app, index) => (
              <div key={index} className="flex items-start">
                <CheckCircle className="h-6 w-6 text-red-600 mr-3 flex-shrink-0 mt-1" />
                <span className="text-gray-700">{app}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Find the Right Industrial Pump</h2>
          <p className="text-xl mb-8 text-red-100">
            Contact us to learn more about these industrial pump applications.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact-us"
              className="px-8 py-4 bg-white text-red-600 rounded-lg hover:bg-gray-100 transition-colors font-semibold inline-flex items-center justify-center"
            >
              Contact Us
            </Link>
            <Link
              href="/resources/application-data-sheets"
              className="px-8 py-4 bg-red-800 text-white rounded-lg hover:bg-red-900 transition-colors font-semibold inline-flex items-center justify-center"
            >
              <FileText className="w-4 h-4 mr-2" />
              Submit Data Sheet
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
