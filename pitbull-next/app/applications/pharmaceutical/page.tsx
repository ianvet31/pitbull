import { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle, FileText, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Pharmaceutical Industry Pumps | Pitbull Pumps',
  description: 'Industrial pumps for pharmaceutical applications including explosion-proof environments, solvent handling, acid waste, and clean-in-place systems.',
};

const applications = [
  'Acid caustic sumps',
  'Acids or caustic transfer',
  'Alcohol, acetone, solvent pumps',
  'Boiler room basement sumps',
  'Clean-in-place systems',
  'Condensate return',
  'Corrosive applications',
  'Explosion-proof applications',
  'Filter press pumps',
  'Filtration services',
  'Floor wash sumps',
  'Grit separator sumps',
  'Hot transfer services',
  'Industrial wastewater',
  'Lab sumps',
  'Lab waste pumps',
  'pH neutralizing sumps',
  'Rags, trash and debris',
  'Saw water sumps',
  'Screen wash sumps',
  'Separator drain sumps',
  'Separator underflow',
  'Sewage and wastewater sumps',
  'Slurry and sludge pumps',
  'Steam condensate return',
  'Sump pumps',
  'Tank car unloading sumps',
  'Trench drains and grit chambers',
  'Truck wash',
  'Underground sewage ejectors',
  'Vacuum knockout pots',
  'Water and soluble oil',
  'Wet fiber, paper towels',
];

export default function PharmaceuticalPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white py-10 border-b-4 border-[#dd191d] border-b-4 border-[#dd191d]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <h1 className="text-3xl font-bold mb-2 uppercase tracking-wide">
              Pharmaceutical Industry Pumps
            </h1>
            <p className="text-base text-gray-200">
              Reliable pumping solutions for pharmaceutical manufacturing and processing environments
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
                Explosion-proof wastewater pumps are required in pharmaceutical applications involving solvents, alcohol or acetone. These pumps should also be able to handle common debris such as rubber gloves, string mop heads, wet fiber material and scraps from drum liner waste streams. Other typical applications include corrosive wastewater pH neutralizing sumps, filter-press services, grit chamber separator underflow or hot condensate return transfer services (up to 210 degrees Fahrenheit).
              </p>
              <p className="text-sm leading-relaxed">
                Pitbull Pumps offers <Link href="/products/submersible-pumps" className="text-red-600 hover:text-red-700 font-semibold">industrial submersible pumps</Link> and <Link href="/products/transfer-pumps" className="text-red-600 hover:text-red-700 font-semibold">transfer pumps</Link> for these pharmaceutical industrial pump applications. They're ideal for these services because of their <Link href="/technology" className="text-red-600 hover:text-red-700 font-semibold">simple and rugged design</Link> that allows debris and slurries to flow through easily without clogging. And their design lacks the internal parts that can fail from abrasive wear, such as impellers, diaphragms, seals or motors.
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
              What Pharmaceutical Applications Can Pitbull Pumps Handle?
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
                <Link href="/contact-us" className="text-red-600 hover:text-red-700 font-semibold">Contact us</Link> for more information on pharmaceutical industrial pump applications or to discuss your unique requirements. Want to get right down to brass tacks? Submit an <Link href="/resources/specifications" className="text-red-600 hover:text-red-700 font-semibold">application data sheet</Link> for the type of pump you need, and we'll get back in touch soon with information on the right pump for your situation.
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
