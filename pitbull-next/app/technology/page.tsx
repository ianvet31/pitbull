import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Users, Lightbulb } from "lucide-react";

export const metadata: Metadata = {
  title: "Technology | Pitbull Industrial Pumps",
  description: "Learn about the innovative technology and engineering behind Pitbull Industrial Pumps.",
};

export default function TechnologyPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Our Technology</h1>
          <p className="text-xl text-gray-300">
            Innovation and engineering excellence in every pump
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Simple Design, Superior Performance
            </h2>
            <p className="text-gray-700 mb-6 text-lg">
              At Pitbull Pumps, we believe that the best technology is simple, reliable, and 
              effective. Our unique design philosophy focuses on creating pumps that are easy 
              to maintain, incredibly durable, and deliver consistent performance in the most 
              challenging environments.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-12">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#dd191d] text-white rounded-full mb-4">
                  <Lightbulb className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Innovation</h3>
                <p className="text-gray-600">
                  Cutting-edge designs that solve real-world problems
                </p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#dd191d] text-white rounded-full mb-4">
                  <Award className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Quality</h3>
                <p className="text-gray-600">
                  Premium materials and rigorous testing standards
                </p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#dd191d] text-white rounded-full mb-4">
                  <Users className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Support</h3>
                <p className="text-gray-600">
                  Expert engineering assistance when you need it
                </p>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Key Technology Features
            </h2>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Rugged Construction
                </h3>
                <p className="text-gray-700">
                  Our pumps are built with heavy-duty materials including stainless steel, 
                  cast iron, and specialized alloys designed to withstand corrosion, abrasion, 
                  and extreme temperatures. Every component is engineered for maximum durability 
                  and long service life.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Simple Serviceability
                </h3>
                <p className="text-gray-700">
                  We design our pumps with maintenance in mind. Critical wear parts are easily 
                  accessible, and our straightforward design means faster repairs and less downtime. 
                  No special tools or complex procedures required.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Versatile Applications
                </h3>
                <p className="text-gray-700">
                  From handling clean water to abrasive slurries, from low-temperature to 
                  high-heat applications, our pumps are engineered to adapt to your specific 
                  needs. Custom configurations ensure optimal performance for your unique application.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Energy Efficiency
                </h3>
                <p className="text-gray-700">
                  Modern motor technology and optimized hydraulic designs ensure maximum 
                  efficiency, reducing energy costs and environmental impact while maintaining 
                  superior performance.
                </p>
              </div>
            </div>

            <div className="mt-12 bg-gray-50 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Custom Engineering Solutions
              </h2>
              <p className="text-gray-700 mb-6">
                When standard solutions won't work, our engineering team can design custom 
                pumps tailored to your exact specifications. We work closely with you to 
                understand your application and deliver a solution that exceeds expectations.
              </p>
              <Link
                href="/products/custom-pumps"
                className="inline-flex items-center text-[#dd191d] font-semibold hover:underline"
              >
                Learn About Custom Pumps
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#dd191d] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Experience the Pitbull Difference?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact us to discuss how our technology can solve your pumping challenges.
          </p>
          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center px-8 py-3 bg-white text-[#dd191d] font-semibold rounded-md hover:bg-gray-100 transition-colors"
          >
            Get In Touch
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
