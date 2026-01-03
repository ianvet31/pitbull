import Link from 'next/link';
import { CheckCircle, FileText } from 'lucide-react';

export const metadata = {
  title: 'Automotive Industry Applications | Pitbull Pumps',
  description: 'Pitbull Pumps can handle difficult automotive industry sump and transfer pump applications without clogging or corrosion.',
};

export default function AutomotivePage() {
  const applications = [
    'Chip, grinding and turning waste sumps',
    'Hydromation sumps, coolant with metal chips',
    'Machining chip and coolant sumps',
    'Overhead spray washer service',
    'Paint sludge and water sumps',
    'Sand, ash sumps in foundry plants',
    'Waste, trash and sewage pumps',
    'Waste hydraulic oil sumps',
    'Filter-press feed, plating and misc. waste stream pumps',
    'Automatic indexing vacuum assist & gravity feed filter sumps',
    'Vacuum drum filtration pumps',
    'Hot condensate sumps',
    'Lapping compound transfer pumps',
    'Plating and prep services',
    'Acid caustic parts cleaner circulation pumps',
    'Porcelain coating lines, constant feed (dual) water based pumps',
    'Tramp oil skimmer service separator pumps',
    'Slop oil recovery',
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-10 border-b-4 border-[#dd191d]">
        <div className="container mx-auto px-6">
          <h1 className="text-3xl font-bold mb-2 uppercase tracking-wide">Industry Applications: Automotive</h1>
          <p className="text-base text-gray-200">
            Reliable sump and transfer pumps for automotive manufacturing
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-10">
        {/* Description */}
        <div className="max-w-4xl mb-10">
          <div className="prose max-w-none">
            <p className="text-sm text-gray-700 leading-relaxed mb-4">
              The automotive industry demands reliable sump and{' '}
              <Link href="/products/transfer-pumps" className="text-red-600 hover:text-red-700">
                transfer pumps
              </Link>{' '}
              for manufacturing processes including parts stamping, assembly, machining, painting and washing. Pitbull{' '}
              <Link href="/products/submersible-pumps" className="text-red-600 hover:text-red-700">
                sump and wastewater pumps
              </Link>{' '}
              can handle wastewater with debris, paint sludge, hot condensate, and abrasives (such as machining chips) without clogging. Our pumps are resistant to corrosive liquids or chemicals.{' '}
              <Link href="/products/custom-pumps" className="text-red-600 hover:text-red-700">
                Custom pumps
              </Link>{' '}
              are also available for oil separator applications such as oil skimming or recovery.
            </p>
          </div>
        </div>

        {/* Applications List */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 uppercase">
            What Automotive Applications Can Pitbull Industrial Pumps Handle?
          </h2>
          <div className="grid md:grid-cols-2 gap-x-6 gap-y-3">
            {applications.map((app, index) => (
              <div key={index} className="flex items-start">
                <CheckCircle className="h-4 w-4 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">{app}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Need Help with Your Application?</h2>
          <p className="text-xl mb-8 text-red-100">
            Contact us to learn more about these automotive pump applications or submit an application data sheet to get started.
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
              <FileText className="w-5 h-5 mr-2" />
              Submit Data Sheet
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
