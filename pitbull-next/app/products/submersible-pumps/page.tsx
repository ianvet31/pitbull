import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Industrial Submersible Pumps | Pitbull Industrial Pumps",
  description: "Rugged submersible pumps designed for harsh industrial environments. Handles solids, corrosives, and high temperatures.",
};

export default function SubmersiblePumpsPage() {
  return (
    <div>
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-10 border-b-4 border-[#dd191d]">
        <div className="container mx-auto px-6">
          <h1 className="text-3xl lg:text-4xl font-bold mb-2 uppercase tracking-wide">
            Industrial Submersible Pumps
          </h1>
          <p className="text-base text-gray-200">
            Rugged, reliable submersible pumps for the toughest industrial applications
          </p>
        </div>
      </section>

      <section className="py-10 bg-white border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 uppercase">
                Built for Extreme Conditions
              </h2>
              <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                Pitbull submersible pumps are engineered to withstand the harshest industrial 
                environments. Whether you're pumping corrosive chemicals, high-temperature fluids, 
                or solids-laden liquids, our submersible pumps deliver reliable performance day after day.
              </p>
              <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                Our unique design features heavy-duty construction, wear-resistant materials, and 
                simple serviceability that keeps your operations running smoothly with minimal downtime.
              </p>
            </div>
            <div className="rounded border border-gray-300 overflow-hidden">
              <Image
                src="/images/products/submersible-pump.jpg"
                alt="Industrial Submersible Pump"
                width={600}
                height={400}
                className="w-full h-auto"
              />
            </div>
          </div>

          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 uppercase">
              Key Features & Benefits
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                "Rugged stainless steel or cast iron construction",
                "Handles solids up to 2 inches in diameter",
                "Available in 1 HP to 25 HP ratings",
                "Explosion-proof motors available",
                "Self-cooling design for extended operation",
                "Easy access for maintenance and repairs",
                "Corrosion-resistant materials",
                "Reliable mechanical seals",
                "Suitable for continuous duty operation",
              ].map((feature, index) => (
                <div key={index} className="flex items-start space-x-2 bg-gray-50 p-2 rounded border border-gray-200">
                  <CheckCircle className="w-4 h-4 text-[#dd191d] flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 uppercase">
              Common Applications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 border border-gray-200 rounded p-4">
                <h3 className="text-base font-bold text-gray-900 mb-2">
                  Industrial Sump Pumping
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Ideal for dewatering sumps, pits, and collection tanks in manufacturing facilities.
                </p>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded p-4">
                <h3 className="text-base font-bold text-gray-900 mb-2">
                  Wastewater Treatment
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Reliable performance in lift stations, aeration basins, and clarifiers.
                </p>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded p-4">
                <h3 className="text-base font-bold text-gray-900 mb-2">
                  Chemical Processing
                </h3>
                <p className="text-gray-700">
                  Corrosion-resistant options for handling aggressive chemicals.
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Mining Operations
                </h3>
                <p className="text-gray-700">
                  Heavy-duty construction for abrasive slurries and mine dewatering.
                </p>
              </div>
            </div>
          </div>

          {/* Models Table */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Available Models
            </h2>
            <div className="overflow-x-auto bg-gray-50 rounded-lg shadow">
              <table className="w-full">
                <thead className="bg-[#dd191d] text-white">
                  <tr>
                    <th className="px-6 py-4 text-left">Model</th>
                    <th className="px-6 py-4 text-left">Power</th>
                    <th className="px-6 py-4 text-left">Flow Rate</th>
                    <th className="px-6 py-4 text-left">Max Head</th>
                    <th className="px-6 py-4 text-left">Solids</th>
                    <th className="px-6 py-4 text-left">Weight</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="hover:bg-gray-100 transition-colors">
                    <td className="px-6 py-4 font-semibold text-[#dd191d]">S2C</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                  </tr>
                  <tr className="hover:bg-gray-100 transition-colors">
                    <td className="px-6 py-4 font-semibold text-[#dd191d]">S2S</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                  </tr>
                  <tr className="hover:bg-gray-100 transition-colors">
                    <td className="px-6 py-4 font-semibold text-[#dd191d]">S3C</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                  </tr>
                  <tr className="hover:bg-gray-100 transition-colors">
                    <td className="px-6 py-4 font-semibold text-[#dd191d]">S3S</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                  </tr>
                  <tr className="hover:bg-gray-100 transition-colors">
                    <td className="px-6 py-4 font-semibold text-[#dd191d]">S3X2S</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                  </tr>
                  <tr className="hover:bg-gray-100 transition-colors">
                    <td className="px-6 py-4 font-semibold text-[#dd191d]">S4C</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                  </tr>
                  <tr className="hover:bg-gray-100 transition-colors">
                    <td className="px-6 py-4 font-semibold text-[#dd191d]">S4S</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                  </tr>
                  <tr className="hover:bg-gray-100 transition-colors">
                    <td className="px-6 py-4 font-semibold text-[#dd191d]">S4X3S</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                  </tr>
                  <tr className="hover:bg-gray-100 transition-colors">
                    <td className="px-6 py-4 font-semibold text-[#dd191d]">S4X4C</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                  </tr>
                  <tr className="hover:bg-gray-100 transition-colors">
                    <td className="px-6 py-4 font-semibold text-[#dd191d]">S4X4S</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                  </tr>
                  <tr className="hover:bg-gray-100 transition-colors">
                    <td className="px-6 py-4 font-semibold text-[#dd191d]">S6C</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                  </tr>
                  <tr className="hover:bg-gray-100 transition-colors">
                    <td className="px-6 py-4 font-semibold text-[#dd191d]">S6S</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                  </tr>
                  <tr className="hover:bg-gray-100 transition-colors">
                    <td className="px-6 py-4 font-semibold text-[#dd191d]">S6X4C</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                  </tr>
                  <tr className="hover:bg-gray-100 transition-colors">
                    <td className="px-6 py-4 font-semibold text-[#dd191d]">S6X4S</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                  </tr>
                  <tr className="hover:bg-gray-100 transition-colors">
                    <td className="px-6 py-4 font-semibold text-[#dd191d]">S8C</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                  </tr>
                  <tr className="hover:bg-gray-100 transition-colors">
                    <td className="px-6 py-4 font-semibold text-[#dd191d]">S8S</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                    <td className="px-6 py-4 text-gray-700">TBD</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-[#dd191d] rounded-lg p-8 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">
              Need a Custom Submersible Pump Solution?
            </h2>
            <p className="text-xl mb-6">
              Contact our engineering team to discuss your specific requirements.
            </p>
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-[#dd191d] font-semibold rounded-md hover:bg-gray-100 transition-colors"
            >
              Contact Us
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
