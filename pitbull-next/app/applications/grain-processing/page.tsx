import Link from 'next/link';
import { CheckCircle, FileText } from 'lucide-react';

export const metadata = {
  title: 'Grain Processing Industry Applications | Pitbull Pumps',
  description: 'Reliable sump pumps for grain processing runoff, wash down areas, spent grain, and waste mash. Explosion-proof design.',
};

export default function GrainProcessingPage() {
  const applications = [
    'Coal pit, powerhouse sumps',
    'Condensate return',
    'Hot liquid sumps',
    'Outdoor run-off sumps',
    'Spent grain sumps',
    'Rail car and grain trailer unloading sumps',
    'Vitamin E plants',
    'Wash down areas',
    'Waste mash',
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-10 border-b-4 border-[#dd191d] border-b-4 border-[#dd191d] border-b border-gray-200">
        <div className="container mx-auto px-6">
          <h1 className="text-3xl font-bold mb-2 uppercase tracking-wide">Industry Applications: Grain Processing</h1>
          <p className="text-base text-gray-200">
            Solid handling grain pumps for reliable grain processing operations
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-10 border-b border-gray-200">
        <div className="max-w-4xl mb-10">
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Grain processing plants need reliable{' '}
              <Link href="/products/submersible-pumps" className="text-red-600 hover:text-red-700">
                industrial sump pumps
              </Link>{' '}
              for runoff, wash down areas, spent grain, or waste mash. Most pumps repeatedly clog and fail from the demands of pumping debris and slurry. The{' '}
              <Link href="/technology" className="text-red-600 hover:text-red-700">
                unique pneumatic displacement design
              </Link>{' '}
              of{' '}
              <Link href="/products" className="text-red-600 hover:text-red-700">
                Pitbull Pumps
              </Link>
              ' solid handling grain pump allows the movement of slurries and solids through its wide passages without clogging.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              These pumps have a simple yet effective design that involves a hollow chamber and two check valves, making them ideal for various applications involved in grain processing. This pneumatic powered pump doesn't require electric motors, impellers, diaphragms, or seals. Thanks to the solid handling grain pump's simple design, spent grains, mash or washdown solids are no trouble. In addition, the product is explosion-proof. The pneumatic design keeps everyone safe from shock hazards, reduces installation costs and requires significantly less maintenance.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Pitbull Pumps are manufactured entirely in the United States from high-quality materials, ensuring you're left with a pump that will hold up for years to come. Our durable materials are also resistant to corrosion and abrasion.
            </p>
          </div>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-6 uppercase text-gray-900">
            What Grain Processing Applications Can Pitbull Solid Handling Grain Pumps Take Care of For You?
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
          <h2 className="text-3xl font-bold mb-4">Grain Processing Pump Solutions</h2>
          <p className="text-xl mb-8 text-red-100">
            Contact us for more information about how our pumps can help your grain processing plant.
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
