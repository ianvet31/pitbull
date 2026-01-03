import { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle, FileText, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Other Industries - Diverse Applications | Pitbull Pumps',
  description: 'Pitbull Pumps serve diverse industries including biodiesel, electronics, hospitals, military, recycling, and more with reliable explosion-proof pumping solutions.',
};

const applications = [
  { industry: 'Bio-Diesel', apps: 'waste, slurries, effluent treatment, explosion proof areas, grain sumps' },
  { industry: 'Blending plants', apps: 'varied' },
  { industry: 'Cement, Rock and Gravel Quarries', apps: 'explosion proof areas, waste, sludge, slurries' },
  { industry: 'Ceramics, Porcelain', apps: 'ceramic waste stream sumps' },
  { industry: 'Electronics', apps: 'metals recovery, sludge dewatering' },
  { industry: 'Engineering Firms', apps: 'custom pumps and configurations' },
  { industry: 'Environmental', apps: 'oil/water recovery and separation, live fish/organisms' },
  { industry: 'Facility Utilities', apps: 'brine recirculation, condensate returns' },
  { industry: 'Fish farms', apps: 'live fish, shellfish, organisms' },
  { industry: 'Glass Plants', apps: 'grinding sludge, wastewater sumps with glass' },
  { industry: 'Government Nuclear Weapons Facilities', apps: 'radioactive waste sludge' },
  { industry: 'Hospitals', apps: 'brine recirculation, condensate returns, fiber laden wastewater, sewage' },
  { industry: 'Hotels', apps: 'condensate returns, fiber laden wastewater, sewage' },
  { industry: 'Incinerators', apps: 'ash handling' },
  { industry: 'Leather Tanning', apps: 'tanning waste sumps' },
  { industry: 'Military Bases', apps: 'armored vehicle wash mud/grease/debris, condensate returns, sewage, fiber laden wastewater' },
  { industry: 'Mold Makers', apps: 'water based mold coat services' },
  { industry: 'Navy', apps: 'shipboard sewage, hot condensate' },
  { industry: 'Non-emulsifying', apps: 'water/hydrocarbon pumping' },
  { industry: 'Oil Water Separators', apps: 'oil/water recovery & separation' },
  { industry: 'Paint Pigment', apps: 'slurry transfer, TiO₂ dewatering, paint scum pumps' },
  { industry: 'Printing', apps: 'ink transfer pumps, waste ink sumps' },
  { industry: 'Recycling and Battery Plants', apps: 'lead, acid and plastic waste transfer, metals recovery, filter press/sludge dewatering, battery case smasher/washer sumps' },
  { industry: 'Refractory', apps: 'grit sumps, slurry pumps' },
  { industry: 'Shear Sensitive Transfer', apps: 'latex, polymers' },
  { industry: 'Starch Plants', apps: 'waste, slurries, effluent treatment, explosion proof areas, grain sumps' },
  { industry: 'Stone Cutting', apps: 'cutting wheel and grinding swarf' },
  { industry: 'Tank & Truck Wash', apps: 'dirt/debris/oil/grease waste water' },
  { industry: 'Textile', apps: 'stonewashing slurry, commercial laundry, fiber laden wastewater' },
  { industry: 'Tire and Rubber', apps: 'soapstone slurry, rubber pellets, hot talc solution sumps, kaolin clay circulation service, hot condensate' },
  { industry: 'Train Yards, Stations and Terminals', apps: 'raw sewage, waste/trash sumps, truck, train and bus wash' },
  { industry: 'Universities', apps: 'brine recirculation, condensate returns' },
  { industry: 'Waterjet Cutting', apps: 'spent garnet slurry' },
];

export default function OtherPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white py-10 border-b-4 border-[#dd191d] border-b-4 border-[#dd191d]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <h1 className="text-3xl font-bold mb-2 uppercase tracking-wide">
              Other Industries - Diverse Applications
            </h1>
            <p className="text-base text-gray-200">
              Pitbull Pumps serve a wide range of unique industrial applications
            </p>
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="prose max-w-none">
              <p className="text-sm leading-relaxed">
                Pitbull Pumps can be found in many diverse industries that deal with difficult industrial pump applications. The Pitbull Pump has been adopted by electronics plants, biodiesel plants, hospitals, hotels and military bases alike for its reliability. The <Link href="/technology" className="text-red-600 hover:text-red-700 font-semibold">Pitbull Pump's design</Link> makes it compatible with explosion-proof environments and uniquely capable of pumping debris without clogging.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Applications Grid */}
      <section className="py-16 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 uppercase text-gray-900">
              What Diverse Industry Applications Are Pitbull Pumps Used In?
            </h2>
            <div className="space-y-4">
              {applications.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-red-600">{item.industry}:</span>{' '}
                    <span className="text-gray-700">{item.apps}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="prose max-w-none">
              <p className="text-sm leading-relaxed">
                <Link href="/contact-us" className="text-red-600 hover:text-red-700 font-semibold">Contact us</Link> for more information on these industrial pump applications or to discuss your unique requirements. Want to get right down to the nitty-gritty? Submit an <Link href="/resources/specifications" className="text-red-600 hover:text-red-700 font-semibold">application data sheet</Link> for the type of pump you need, and we'll get back in touch soon with information on the right pump for your situation.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
              >
                Contact Us
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/resources/specifications"
                className="inline-flex items-center gap-2 bg-gray-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-900 transition-colors"
              >
                <FileText className="w-4 h-4" />
                Application Data Sheet
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
