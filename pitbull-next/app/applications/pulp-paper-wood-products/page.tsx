import { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle, FileText, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Pulp, Paper & Wood Products Industry Pumps | Pitbull Pumps',
  description: 'Pneumatic trash pumps for pulp, paper, and wood products applications handling fiber, wood chips, and debris without clogging.',
};

const applications = [
  'Belt conveyor sumps',
  'Caustic transfer services including, black, green & white liquor',
  'Clarifier underflow',
  'Contaminated effluent services',
  'DAF system sludge',
  'Debarking and chip sumps',
  'Hydropulper sumps',
  'Hot condensate return and transfer',
  'Kaolin and lime slurry',
  'Outside sumps',
  'Paper coating area sumps',
  'Press section sumps',
  'Pulp and paper stock wash down sumps',
  'Raw sewage and general trash sumps',
  'Secondary stock sumps',
  'Sumps around paper coating areas',
  'Tank car unloading sumps',
  'Wash down sumps around paper machines, stock chests',
];

export default function PulpPaperWoodPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white py-10 border-b-4 border-[#dd191d] border-b-4 border-[#dd191d]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <h1 className="text-3xl font-bold mb-2 uppercase tracking-wide">
              Pulp, Paper & Wood Products Industry Pumps
            </h1>
            <p className="text-base text-gray-200">
              Pneumatic trash pumps for handling fiber, debris, and corrosive environments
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
                The pulp, paper and wood products industries requires pumps capable of solids and trash handling while also being corrosion and abrasion resistant. Sump pumps within hydropulper locations need to handle trash that may include rope, wire, plastic, and metal debris. Sumps from the wet fiber screening, pressing, and wood digestion processes need to be not only corrosion and abrasion resistant, but also able to handle paper fiber or wood chips.
              </p>
              <p className="text-sm leading-relaxed">
                <Link href="/products" className="text-red-600 hover:text-red-700 font-semibold">Pitbull Pumps</Link> offers pneumatic trash pumps for pulp, paper, and wood product applications. They're reliable when other pumps fail because their unique pneumatic displacement design can <Link href="/technology" className="text-red-600 hover:text-red-700 font-semibold">handle trash, slurries, and sludge without clogging.</Link> The pumps' simple design works best for a variety of applications dealing with solids such as pulp, paper, and wood. The design includes a hollow chamber with two check valves and full pipe diameter passages. There are no impellers, diaphragms, seals, or motors.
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
              What Pulp, Paper, and Wood Applications Can Pitbull Pumps' Pneumatic Trash Pumps Handle?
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
                <Link href="/contact-us" className="text-red-600 hover:text-red-700 font-semibold">Contact us</Link> for more information about these pulp, paper and wood products applications. Want to get down to the nitty-gritty now? Submit an <Link href="/resources/specifications" className="text-red-600 hover:text-red-700 font-semibold">application data sheet</Link> for the type of pump you need, and we'll get back in touch soon with information on the right pump for your situation. If your application is really unique, we can offer <Link href="/products/custom-pumps" className="text-red-600 hover:text-red-700 font-semibold">custom industrial pumps</Link>. This ensures you have the right pump to meet your specific needs.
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
