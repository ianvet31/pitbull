import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Pitbull Industrial Pumps",
  description: "Learn about Pitbull Industrial Pumps - manufacturer of rugged, reliable industrial pump solutions.",
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">About Pitbull Pumps</h1>
          <p className="text-xl text-gray-300">
            Manufacturing Excellence in Industrial Pump Solutions
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-gray-700 mb-6">
                Pitbull Industrial Pumps is dedicated to manufacturing the most rugged and reliable 
                industrial pumps available. Our unique and simple design philosophy ensures that our 
                pumps can handle the most difficult applications across a wide range of industries.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">
                Why Pitbull Pumps?
              </h2>
              <p className="text-gray-700 mb-6">
                Unlike many industrial pumps on the market, Pitbull Pumps are designed with simplicity 
                and durability in mind. Our pumps feature:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-3 mb-6">
                <li>Simple, rugged construction that stands up to harsh industrial environments</li>
                <li>Easy maintenance with readily available parts and straightforward serviceability</li>
                <li>Exceptional reliability that minimizes downtime and maximizes productivity</li>
                <li>Versatile designs that can be customized for specific applications</li>
                <li>Proven performance in demanding industries worldwide</li>
              </ul>

              <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">
                Our Expertise
              </h2>
              <p className="text-gray-700 mb-6">
                With years of experience in industrial pump manufacturing, we understand the unique 
                challenges faced by industries ranging from chemical processing to wastewater treatment. 
                Our team of engineers and technicians work closely with customers to ensure each pump 
                solution meets their specific requirements.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">
                Quality Commitment
              </h2>
              <p className="text-gray-700 mb-6">
                Every Pitbull Pump is manufactured to the highest quality standards. We use premium 
                materials and rigorous testing procedures to ensure that each pump delivers reliable 
                performance in even the most demanding conditions. Our commitment to quality extends 
                beyond the initial sale - we provide comprehensive support and service to keep your 
                pumps running at peak efficiency.
              </p>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row gap-4">
              <Link
                href="/products"
                className="inline-flex items-center justify-center px-8 py-3 bg-[#dd191d] text-white font-semibold rounded-md hover:bg-[#f6484c] transition-colors"
              >
                View Our Products
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                href="/team"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-[#dd191d] text-[#dd191d] font-semibold rounded-md hover:bg-[#dd191d] hover:text-white transition-colors"
              >
                Meet Our Team
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
