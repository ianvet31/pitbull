import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Products | Pitbull Industrial Pumps",
  description: "Browse our complete line of industrial pumps including submersible, transfer, filter press, and condensate return pumps.",
};

export default function ProductsPage() {
  const products = [
    {
      title: "Industrial Submersible Pumps",
      description:
        "Our submersible pumps are designed to handle the toughest applications in harsh industrial environments. Built with rugged construction and reliable components, these pumps can handle solids-laden liquids, corrosive chemicals, and high-temperature fluids.",
      features: [
        "Rugged stainless steel or cast iron construction",
        "Handles solids up to 2 inches",
        "Available in various horsepower ratings",
        "Explosion-proof options available",
        "Easy maintenance and serviceability",
      ],
      href: "/products/submersible-pumps",
      image: "/images/products/submersible-pump.jpg",
    },
    {
      title: "Pneumatic Transfer Pumps",
      description:
        "Pitbull pneumatic transfer pumps offer safe, reliable fluid transfer without electricity. Perfect for hazardous environments, these air-operated pumps eliminate spark risks while providing consistent performance.",
      features: [
        "Air-operated for intrinsically safe operation",
        "Self-priming capability",
        "Handles viscous and abrasive fluids",
        "Portable and easy to install",
        "Minimal maintenance required",
      ],
      href: "/products/transfer-pumps",
      image: "/images/products/transfer-pump.jpg",
    },
    {
      title: "Industrial Filter Press Pumps",
      description:
        "Specially designed for filter press applications, these high-pressure pumps deliver consistent flow and pressure for optimal filtration performance. Built to handle abrasive slurries and maintain pressure throughout the filter cycle.",
      features: [
        "High-pressure capability",
        "Handles abrasive slurries",
        "Consistent flow and pressure",
        "Heavy-duty construction",
        "Long service life",
      ],
      href: "/products/filter-press-pumps",
      image: "/images/products/filter-press-pump.jpg",
    },
    {
      title: "Hot Condensate Return Pumps",
      description:
        "Our condensate return pumps are engineered to handle high-temperature condensate in steam systems. These specialized pumps ensure efficient energy recovery and reliable operation in demanding steam plant applications.",
      features: [
        "Handles temperatures up to 250°F",
        "Corrosion-resistant materials",
        "Designed for continuous operation",
        "Compact footprint",
        "Energy-efficient operation",
      ],
      href: "/products/hot-condensate-return-pumps",
      image: "/images/products/condensate-pump.jpg",
    },
    {
      title: "Custom Pump Solutions",
      description:
        "When standard pumps won't meet your needs, Pitbull Pumps offers custom-engineered solutions. Our team works with you to design and manufacture pumps tailored to your specific application requirements.",
      features: [
        "Custom materials and coatings",
        "Specialized impeller designs",
        "Application-specific configurations",
        "Unique size and capacity requirements",
        "Expert engineering support",
      ],
      href: "/products/custom-pumps",
      image: "/images/products/product-group.png",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Explore our complete line of rugged, reliable industrial pumps engineered for 
            the toughest applications.
          </p>
        </div>
      </section>

      {/* Products List */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {products.map((product, index) => (
              <div
                key={index}
                className={`flex flex-col lg:flex-row gap-8 items-start ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {product.title}
                  </h2>
                  <p className="text-gray-700 mb-6 text-lg">
                    {product.description}
                  </p>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    Key Features:
                  </h3>
                  <ul className="space-y-2 mb-6">
                    {product.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-start text-gray-700"
                      >
                        <span className="text-[#dd191d] mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={product.href}
                    className="inline-flex items-center text-[#dd191d] font-semibold hover:underline"
                  >
                    Learn More About {product.title}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
                <div className="flex-1 rounded-lg overflow-hidden shadow-lg">
                  <Image
                    src={product.image}
                    alt={product.title}
                    width={600}
                    height={400}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Need Help Choosing the Right Pump?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Our team of experts is ready to help you select the perfect pump for your application.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center px-8 py-3 bg-[#dd191d] text-white font-semibold rounded-md hover:bg-[#f6484c] transition-colors"
            >
              Contact Us
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              href="/resources"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-[#dd191d] text-[#dd191d] font-semibold rounded-md hover:bg-[#dd191d] hover:text-white transition-colors"
            >
              View Resources
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
