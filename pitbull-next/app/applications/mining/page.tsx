import Link from 'next/link';
import { CheckCircle, FileText } from 'lucide-react';

export const metadata = {
  title: 'Mining Industry Applications | Pitbull Pumps',
  description: 'Heavy-duty industrial pumps for mining dewatering, sludge/slurry transfer, and acidic conditions. Rugged and reliable.',
};

export default function MiningPage() {
  const applications = [
    'Coal mine sumps and belt transfer areas',
    'Sludge and slurry transfer',
    'Coal and coke fines',
    'Outdoor run-off sumps',
    'Wash down areas',
    'Coal pit, powerhouse sumps',
    'Condensate return',
    'Copper mine sumps',
    'Copper extraction fluids and waste streams',
    'Sulfuric acid tank car unloading',
    'Acid and refinery sludge transfer',
    'Salt mine sumps',
    'Dewatering sumps',
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-10 border-b-4 border-[#dd191d] border-b-4 border-[#dd191d] border-b border-gray-200">
        <div className="container mx-auto px-6">
          <h1 className="text-3xl font-bold mb-2 uppercase tracking-wide">Industry Applications: Mining</h1>
          <p className="text-base text-gray-200">
            Rugged industrial pumps for demanding mining operations
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-10 border-b border-gray-200">
        <div className="max-w-4xl mb-10">
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Heavy duty industrial pumps are used in the mining industry for dewatering, sludge/slurry transfer, runoff, and wash down areas, and must be able to handle solids, slurries, sludge, and acidic conditions.{' '}
              <Link href="/products/submersible-pumps" className="text-red-600 hover:text-red-700">
                Pitbull pneumatic displacement pumps
              </Link>{' '}
              have a simple, rugged design that doesn't require impellers, seals, diaphragms or motors. Eliminating those components also eliminates their failure due to erosion, corrosion and wear.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              The Pitbull Pump design also limits the possibility of clogging with wide-open passages that allow solids to flow freely, reducing your maintenance costs and saving considerable manpower over the service life. Pitbull Pumps industrial mining pumps are designed and manufactured in the United States using only the highest quality materials to insure their durability and longevity.
            </p>
          </div>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-6 uppercase text-gray-900">
            What Typical Mining Applications Can Pitbull Industrial Mining Pumps Handle?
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
          <h2 className="text-3xl font-bold mb-4">Mining Pump Solutions</h2>
          <p className="text-xl mb-8 text-red-100">
            Contact us for more information about how our industrial mining pumps can meet the needs of your applications.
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
