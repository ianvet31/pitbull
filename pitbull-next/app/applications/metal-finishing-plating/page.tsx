import Link from 'next/link';
import { CheckCircle, FileText } from 'lucide-react';

export const metadata = {
  title: 'Metal Finishing & Plating Industry Applications | Pitbull Pumps',
  description: 'Industrial submersible pumps for metal finishing and plating. Handles strong acids, bases, and corrosive environments.',
};

export default function MetalFinishingPlatingPage() {
  const applications = [
    'Grit chambers',
    'Sludge transfer',
    'Dewatering',
    'Sewage lift',
    'Hot condensate',
    'Dirt/debris/oil/grease waste water',
    'Oil Water Separators',
    'Non-emulsifying water and hydrocarbon pumping',
    'Metals recovery',
    'Sludge dewatering',
    'Disc grinding slurry',
    'Neutralizing sumps',
    'Grit sumps',
    'Plating',
    'Acid neutralizing tanks and sumps',
    'Sludge dewatering/filter-press feed',
    'Slurry transfer',
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-10 border-b-4 border-[#dd191d] border-b-4 border-[#dd191d] border-b border-gray-200">
        <div className="container mx-auto px-6">
          <h1 className="text-3xl font-bold mb-2 uppercase tracking-wide">Industry Applications: Metal Finishing & Plating</h1>
          <p className="text-base text-gray-200">
            Corrosion-resistant pumps for harsh metal finishing environments
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-10 border-b border-gray-200">
        <div className="max-w-4xl mb-10">
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Metal finishing and plating processes use significant amounts of water for cleaning, rinsing, and the treatment and neutralization of plating chemicals. The waste stream must be collected and often dewatered for disposal by a combination of industrial submersible pumps and filter-press feed pumps. Industrial pumps used in metal finishing plants must be able to handle strong acids, bases, heavy metal or oil-containing waste.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              <Link href="/products" className="text-red-600 hover:text-red-700">
                Pitbull Pumps
              </Link>
              ' industrial submersible pumps are ideal for metal finishing and plating applications. Their{' '}
              <Link href="/technology" className="text-red-600 hover:text-red-700">
                simple design
              </Link>{' '}
              foregoes impellers, shafts and seals, motors and diaphragms that often fail from exposure to such a corrosive environment. The pumps are powered by air, meaning there's no need for an electric motor. At Pitbull Pump, we use highest quality, corrosion resistant materials that can withstand many of the high and low pH solutions of metal finishing and plating applications.
            </p>
          </div>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-6 uppercase text-gray-900">
            What Metal Finishing & Plating Applications Can Pitbull Pumps Handle?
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
          <h2 className="text-3xl font-bold mb-4">Metal Finishing Pump Solutions</h2>
          <p className="text-xl mb-8 text-red-100">
            Contact us for more information about how our industrial submersible water pumps can help in metal finishing and plating applications.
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
