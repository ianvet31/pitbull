import Link from 'next/link';
import { CheckCircle, FileText } from 'lucide-react';

export const metadata = {
  title: 'Chemical & Petrochemical Industry Applications | Pitbull Pumps',
  description: 'Low-maintenance industrial pumps for chemical and petrochemical industries. Ideal for chemical sumps, tank farms, and explosion-proof environments.',
};

export default function ChemicalPetrochemicalPage() {
  const applications = [
    'Acid waste sumps',
    'Brine recirculation sumps',
    'Carbon slurry transfer',
    'Carbon waste sumps',
    'Caustic sludge filter press pump',
    'Chemical sumps',
    'Cyclohexane spill pump',
    'Dike area, containment sump',
    'Dilute foaming agent sump',
    'Elevator pit sumps',
    'Explosion-proof area sumps',
    'General outdoor run-off sumps',
    'Herbicide waste sump',
    'Hot condensate return pumps',
    'Knockout pots (under vacuum)',
    'MEK',
    'Methyl chloride condensate return pump',
    'Mixed solvent with trash',
    'Nitric acid – NaOH',
    'Oil skimming and separating',
    'Phosphoric acid and carbon slurry transfer',
    'Sludge dewatering/filter-press feed',
    'Sludge thickener underflow',
    'Sulfuric acid unloading area sumps',
    'Tanker farm sumps',
    'Tanker unloading sump',
    'Titanium dioxide slurry transfer',
    'Transferring very abrasive slurries',
    'Waste fat and water',
    'Water/oil separator',
    '300 F. sulfuric acid with abrasives sump',
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-10 border-b-4 border-[#dd191d] border-b-4 border-[#dd191d] border-b border-gray-200">
        <div className="container mx-auto px-6">
          <h1 className="text-3xl font-bold mb-2 uppercase tracking-wide">Industry Applications: Chemical & Petrochemical</h1>
          <p className="text-base text-gray-200">
            Reliable pumps for corrosive, abrasive, and hazardous chemical applications
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-10 border-b border-gray-200">
        {/* Description */}
        <div className="max-w-4xl mb-10">
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Pitbull pneumatic displacement pumps are the low-maintenance industrial pump of choice for the chemical and petrochemical industries, and are widely used for{' '}
              <Link href="/products/submersible-pumps" className="text-red-600 hover:text-red-700">
                chemical sumps
              </Link>
              ,{' '}
              <Link href="/products/submersible-pumps" className="text-red-600 hover:text-red-700">
                tank farm sumps
              </Link>
              ,{' '}
              <Link href="/products/filter-press-pumps" className="text-red-600 hover:text-red-700">
                caustic sludge filter-press
              </Link>
              , and explosion-proof environments. This positive displacement petrochemical pump is resistant to process and waste stream fluids used in the chemical and petrochemical industries, ranging from cyclohexane to sulfuric acid.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              It's simple{' '}
              <Link href="/technology" className="text-red-600 hover:text-red-700">
                pneumatic displacement design
              </Link>{' '}
              can handle low/high pH, slurries, debris, trash, abrasives, hot condensate, sludge or other viscous materials. Our industrial positive displacement petrochemical pump has a hollow chamber design with full pipe diameter passageways, ensuring that solids and sludges won't get clogged. The pneumatic design principle doesn't require impellers, diaphragms, seals, or electric motors, allowing debris to easily move through the pump.
            </p>
          </div>
        </div>

        {/* Applications List */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-6 uppercase text-gray-900">
            What Chemical & Petrochemical Applications Can Pitbull Pumps Handle?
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

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Need a Custom Chemical Pump Solution?</h2>
          <p className="text-xl mb-8 text-red-100">
            Contact us for more information on these chemical and petrochemical industrial pump applications.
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
