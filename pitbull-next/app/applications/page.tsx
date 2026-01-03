import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Applications | Pitbull Industrial Pumps",
  description: "Discover how Pitbull Industrial Pumps serve various industries including chemical, food processing, mining, pharmaceutical, and more.",
};

export default function ApplicationsPage() {
  const applications = [
    {
      title: "Automotive",
      description:
        "Pumps for paint booths, parts washing, coolant transfer, and wastewater treatment in automotive manufacturing.",
      href: "/applications/automotive",
    },
    {
      title: "Chemical and Petrochemical",
      description:
        "Corrosion-resistant pumps for handling acids, caustics, solvents, and other aggressive chemicals.",
      href: "/applications/chemical-petrochemical",
    },
    {
      title: "Food Processing, Meat Packing and Poultry",
      description:
        "Sanitary pumps for food-grade applications, washdown systems, and waste handling.",
      href: "/applications/food-processing-meat-packing-poultry",
    },
    {
      title: "General Industrial",
      description:
        "Versatile pump solutions for manufacturing, assembly plants, and general industrial applications.",
      href: "/applications/general-industrial",
    },
    {
      title: "Grain Processing",
      description:
        "Reliable pumps for grain milling, ethanol production, and agricultural processing facilities.",
      href: "/applications/grain-processing",
    },
    {
      title: "Metal Finishing and Plating",
      description:
        "Chemical-resistant pumps for plating baths, rinse tanks, and wastewater treatment.",
      href: "/applications/metal-finishing-plating",
    },
    {
      title: "Mining",
      description:
        "Heavy-duty pumps for mine dewatering, slurry transfer, and process water applications.",
      href: "/applications/mining",
    },
    {
      title: "Pharmaceutical",
      description:
        "Clean-in-place compatible pumps for pharmaceutical manufacturing and processing.",
      href: "/applications/pharmaceutical",
    },
    {
      title: "Power Industry",
      description:
        "High-temperature pumps for condensate return, cooling tower sump pumping, and FGD systems.",
      href: "/applications/power-industry",
    },
    {
      title: "Pulp, Paper and Wood Products",
      description:
        "Rugged pumps for pulp mills, paper machines, and wood processing facilities.",
      href: "/applications/pulp-paper-wood-products",
    },
    {
      title: "Steel and Metal Refining",
      description:
        "High-temperature, abrasion-resistant pumps for steel mills and metal refining operations.",
      href: "/applications/steel-metal-refining",
    },
    {
      title: "Water and Wastewater Treatment",
      description:
        "Reliable pumps for municipal and industrial water treatment facilities.",
      href: "/applications/water-wastewater-treatment",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            Applications & Industries
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Pitbull Pumps serves a wide range of industries with reliable, application-specific 
            pump solutions engineered for your unique challenges.
          </p>
        </div>
      </section>

      {/* Applications Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {applications.map((app, index) => (
              <Link
                key={index}
                href={app.href}
                className="bg-white border-2 border-gray-200 p-6 rounded-lg hover:border-[#dd191d] hover:shadow-lg transition-all group"
              >
                <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#dd191d] transition-colors">
                  {app.title}
                </h2>
                <p className="text-gray-600 mb-4">{app.description}</p>
                <div className="flex items-center text-[#dd191d] font-semibold">
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Don't See Your Industry Listed?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            We have experience serving many other industries. Contact us to discuss your 
            specific application requirements.
          </p>
          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center px-8 py-3 bg-[#dd191d] text-white font-semibold rounded-md hover:bg-[#f6484c] transition-colors"
          >
            Contact Our Team
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
