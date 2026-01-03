import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, BookOpen, Newspaper } from "lucide-react";

export const metadata: Metadata = {
  title: "Resources | Pitbull Industrial Pumps",
  description: "Access technical specifications, application data sheets, blog articles, and more resources for industrial pump solutions.",
};

export default function ResourcesPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Resources</h1>
          <p className="text-xl text-gray-300">
            Technical information, specifications, and helpful content for pump selection and operation
          </p>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Link
              href="/resources/application-data-sheets"
              className="bg-white border-2 border-gray-200 p-8 rounded-lg hover:border-[#dd191d] hover:shadow-lg transition-all group"
            >
              <FileText className="w-12 h-12 text-[#dd191d] mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-[#dd191d] transition-colors">
                Application Data Sheets
              </h2>
              <p className="text-gray-600 mb-4">
                Download application-specific data sheets to help select the right pump for your needs.
              </p>
              <div className="flex items-center text-[#dd191d] font-semibold">
                View Data Sheets
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link
              href="/resources/specifications"
              className="bg-white border-2 border-gray-200 p-8 rounded-lg hover:border-[#dd191d] hover:shadow-lg transition-all group"
            >
              <BookOpen className="w-12 h-12 text-[#dd191d] mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-[#dd191d] transition-colors">
                Technical Specifications
              </h2>
              <p className="text-gray-600 mb-4">
                Detailed technical specifications, dimensions, and performance curves for all products.
              </p>
              <div className="flex items-center text-[#dd191d] font-semibold">
                View Specifications
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link
              href="/blog"
              className="bg-white border-2 border-gray-200 p-8 rounded-lg hover:border-[#dd191d] hover:shadow-lg transition-all group"
            >
              <Newspaper className="w-12 h-12 text-[#dd191d] mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-[#dd191d] transition-colors">
                Blog & Articles
              </h2>
              <p className="text-gray-600 mb-4">
                Expert insights, maintenance tips, and industry news from the Pitbull Pumps team.
              </p>
              <div className="flex items-center text-[#dd191d] font-semibold">
                Read Blog
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link
              href="/case-studies"
              className="bg-white border-2 border-gray-200 p-8 rounded-lg hover:border-[#dd191d] hover:shadow-lg transition-all group"
            >
              <FileText className="w-12 h-12 text-[#dd191d] mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-[#dd191d] transition-colors">
                Case Studies
              </h2>
              <p className="text-gray-600 mb-4">
                Real-world examples of how Pitbull Pumps solved challenging applications.
              </p>
              <div className="flex items-center text-[#dd191d] font-semibold">
                View Case Studies
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link
              href="/resources/news"
              className="bg-white border-2 border-gray-200 p-8 rounded-lg hover:border-[#dd191d] hover:shadow-lg transition-all group"
            >
              <Newspaper className="w-12 h-12 text-[#dd191d] mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-[#dd191d] transition-colors">
                Company News
              </h2>
              <p className="text-gray-600 mb-4">
                Latest updates, product releases, and company announcements.
              </p>
              <div className="flex items-center text-[#dd191d] font-semibold">
                View News
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Need Technical Support?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Our technical team is available to help with pump selection, installation, 
            and troubleshooting.
          </p>
          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center px-8 py-3 bg-[#dd191d] text-white font-semibold rounded-md hover:bg-[#f6484c] transition-colors"
          >
            Contact Technical Support
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
