import { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle, FileText, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Steel & Metal Refining Industry Pumps | Pitbull Pumps',
  description: 'High-quality pumping solutions for steel and metal refining handling abrasive slurries, acids, scale, and high-temperature conditions.',
};

const applications = [
  'Belt conveyor sumps',
  'Acid recovery dike sumps',
  'Blast furnace skip pit sumps',
  'Caustic transfer pumps',
  'Clarifier sumps',
  'Coke breeze sumps',
  'Coke plant coal handling sumps',
  'Cold sheet mill sumps',
  'Cooling tower sumps',
  'Electric ARC furnace run-off water collection sumps',
  'Filter building sumps',
  'Furnace room sumps',
  'General sumps – mill scale, oil and grease, trash, rags, wire-ties',
  'Holding furnace basement sumps',
  'Hot acid pumps for rolling and finishing mills',
  'Hot mill hot bed sumps',
  'Hot condensate return',
  'Lab sump',
  'Lime elevator sumps',
  'Lime slaker pumps',
  'Moog oil sumps',
  'Pickling acid sump and transfer pumps',
  'Pipe mill sumps',
  'Plating waste sump',
  'Powerhouse skip pit sumps',
  'Rolling mill crop pit sumps',
  'Rolling mill scale sumps',
  'Saw sumps',
  'Sewage ejector sumps',
  'Thickener Filter-press feed pumps',
  'Thickener underflow pumps',
  'Tin mill sumps',
  'Tube mill basement sumps',
  'White water pumps (water and soluble oil)',
];

export default function SteelMetalRefiningPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white py-10 border-b-4 border-[#dd191d] border-b-4 border-[#dd191d]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <h1 className="text-3xl font-bold mb-2 uppercase tracking-wide">
              Steel & Metal Refining Industry Pumps
            </h1>
            <p className="text-base text-gray-200">
              High-quality pumping solutions for metal manufacturing and steel refining processes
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
                Pitbull Industrial Pumps offers high-quality pumping solutions for metal and steel refining. <Link href="/products/transfer-pumps" className="text-red-600 hover:text-red-700 font-semibold">Transfer pumps</Link> and <Link href="/products/submersible-pumps" className="text-red-600 hover:text-red-700 font-semibold">industrial sumps</Link> are used in most every step of the steel manufacturing process from the blast furnace to casting and rolling, and in applications such as pickling, descaling, washdown, dewatering and effluent handling. These pumps are required to handle abrasive slurries, debris, acidic and/or high temperature conditions, or oil pumping, all challenging applications for any pump.
              </p>
              <p className="text-sm leading-relaxed">
                Pitbull Pumps' metal refining pumping solutions are proven to reliably handle these challenges. Our <Link href="/technology" className="text-red-600 hover:text-red-700 font-semibold">unique pneumatic displacement design</Link> and full pipe passages allow trash, slurries, and sludge to flow through without clogging. Our simple and innovative pump design does not utilize impellers, seals or diaphragms, which can fail under harsh conditions.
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
              What Steel & Metal Refining Applications Can Pitbull Pumps Handle?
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
                <Link href="/contact-us" className="text-red-600 hover:text-red-700 font-semibold">Contact us</Link> for more information about metal refining pumping solutions. Want to get right down to brass tacks? Submit an <Link href="/resources/specifications" className="text-red-600 hover:text-red-700 font-semibold">application data sheet</Link> for the type of pump you need, and we'll get back in touch soon with information on the right pump for your situation.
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
