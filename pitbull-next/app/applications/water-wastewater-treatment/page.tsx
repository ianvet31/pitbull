import { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle, FileText, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Water & Wastewater Treatment Pumps | Pitbull Pumps',
  description: 'Specialized pumps for water and wastewater treatment handling sewage, grit, rags, and municipal applications without clogging.',
};

const applications = [
  'Grit chambers',
  'Grit separator underflow transfer',
  'Lift stations and ejector retrofit',
  'Municipal and industrial raw sewage lift stations',
  'Oil/water separators',
  'Pump station wet wells',
  'Sewage ejector, lift station and grinder pump retrofit',
  'Sewage lift stations',
  'Sewage wet wells',
  'Sewage with rags and string mops',
  'Sludge handling and transfer',
  'Underground sewage ejector sumps',
  'Wastewater treatment sumps',
];

export default function WaterWastewaterTreatmentPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white py-10 border-b-4 border-[#dd191d] border-b-4 border-[#dd191d]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <h1 className="text-3xl font-bold mb-2 uppercase tracking-wide">
              Water & Wastewater Treatment Pumps
            </h1>
            <p className="text-base text-gray-200">
              Specialized pumps for municipal and industrial water treatment applications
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
                Raw sewage lift stations, wet wells, and grinder pumps can present numerous maintenance problems for municipal and industrial customers. String mop heads and cotton rags, sanitary napkins or other fibrous materials commonly encountered in these applications can clog impellers and otherwise reduce flow within sewage pumps. Grit chambers need pumps that don't clog with sand or debris and underground ejector sumps need to operate dependably over time. Pitbull Pumps offers specialized sewage pumping solutions for a number of water and wastewater treatment pumping applications.
              </p>
              <p className="text-sm leading-relaxed">
                These pumps are reliable because Pitbull's <Link href="/technology" className="text-red-600 hover:text-red-700 font-semibold">simple design</Link> works best for applications dealing with solids such as raw sewage, grit, and grease. With a hollow chamber, two check valves, and full pipe diameter passages, the <Link href="/products/submersible-pumps" className="text-red-600 hover:text-red-700 font-semibold">Pitbull Pump</Link> doesn't have the clogs, impellers, diaphragms, seals, or motors found in other pumps.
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
              What Water & Wastewater Treatment Applications Can Pitbull Pumps Handle?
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
                <Link href="/contact-us" className="text-red-600 hover:text-red-700 font-semibold">Contact us</Link> for more information on sewage and wastewater pumping applications. Want to get right down to brass tacks? Submit an <Link href="/resources/specifications" className="text-red-600 hover:text-red-700 font-semibold">application data sheet</Link> for the type of pump you need, and we'll get back in touch soon with information on the right pump for your situation.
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
