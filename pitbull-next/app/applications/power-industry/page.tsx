import { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle, FileText, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Power Industry Pumps | Pitbull Pumps',
  description: 'Specialized pump solutions for power plants and coal industry applications handling abrasives, ash slurries, gypsum, boiler slag, and clinkers.',
};

const applications = [
  'Abrasives pumps',
  'Ash, Pyrite and coal slope belt transfer sumps',
  'Ash slurry pumps',
  'Boiler blow down pumps',
  'Boiler slag',
  'Clinker grinder sumps and washdown areas',
  'Coal and coke fines',
  'Coal and coke pile run-off',
  'Coal car dumper sumps',
  'Coal crusher sumps',
  'Cooling water intake screen wash pumps (with live fish and debris)',
  'Fly ash/bottom ash sumps',
  'Gypsum slurry pumps',
  'Hot condensate, boiler blow down sumps',
  'Lime crusher sumps',
  'Lime slurry transfer pumps',
  'Miscellaneous run-off and trash sumps',
  'Mule haul sumps, coal and water',
  'Screen wash debris sumps',
  'Scrubber slurry pumps',
  'Turbine room sumps',
];

export default function PowerIndustryPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white py-10 border-b-4 border-[#dd191d] border-b-4 border-[#dd191d]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <h1 className="text-3xl font-bold mb-2 uppercase tracking-wide">
              Power Industry Pumps
            </h1>
            <p className="text-base text-gray-200">
              Specialized pump solutions for power generation and coal industry applications
            </p>
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="prose max-w-none">
              <p className="text-sm leading-relaxed mb-4">
                A key challenge for wastewater pumps in power and coal industry applications is the handling of abrasives, often at low to medium flow rates. Limestone or fly ash slurries, gypsum or bottom ash, boiler slag, chunks or clinkers create a maintenance nightmare for most pumps. Pitbull Pump offers specialized pump solutions for applications in the power industry. This pump is uniquely capable of handling the abrasives and solids under low gpm conditions that are common in coal industry applications. The <Link href="/technology" className="text-red-600 hover:text-red-700 font-semibold">simple and rugged design</Link> of the <Link href="/products" className="text-red-600 hover:text-red-700 font-semibold">air-operated Pitbull Pump</Link> allows slurries or clinkers to flow through easily, and it lacks the internal parts that can fail from abrasive wear.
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
              What Power Plant Applications Can Pitbull Pump's Specialized Pump Solutions Handle?
            </h2>
            <div className="grid md:grid-cols-2 gap-3">
              {applications.map((application, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">{application}</span>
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
                <Link href="/contact-us" className="text-red-600 hover:text-red-700 font-semibold">Contact us</Link> to learn more about our specialized pump solutions for the power generation, coal and ash industries. Want to get right down to brass tacks? Submit an <Link href="/resources/specifications" className="text-red-600 hover:text-red-700 font-semibold">application data sheet</Link> for the type of pump you need, and we'll get back in touch soon with information on the right pump for your situation.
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
