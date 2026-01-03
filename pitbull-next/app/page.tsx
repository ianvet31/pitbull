import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle, Wrench, Shield, Zap } from "lucide-react";

export default function Home() {
  const products = [
    {
      title: "Industrial Submersible Pumps",
      description: "Pneumatic submersibles built to outlast conventional pumps in corrosive and abrasive environments.",
      href: "/products/submersible-pumps",
      image: "/images/products/submersible-pump.jpg",
    },
    {
      title: "Pneumatic Transfer Pumps",
      description: "Air-powered reliability with no motors, seals, or diaphragms to fail. Decades of proven performance.",
      href: "/products/transfer-pumps",
      image: "/images/products/transfer-pump.jpg",
    },
    {
      title: "Filter Press Pumps",
      description: "Engineered for continuous operation in high-solids applications with minimal downtime.",
      href: "/products/filter-press-pumps",
      image: "/images/products/filter-press-pump.jpg",
    },
    {
      title: "Condensate Return Pumps",
      description: "Handles extreme temperatures up to 350°F without the wear issues of conventional pumps.",
      href: "/products/hot-condensate-return-pumps",
      image: "/images/products/condensate-pump.jpg",
    },
    {
      title: "Custom Pumps",
      description: "Purpose-built solutions for your most challenging applications.",
      href: "/products/custom-pumps",
      image: "/images/products/product-group.png",
    },
  ];

  const features = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Decades of Service Life",
      description: "Pneumatic design with no motors, seals, or diaphragms means pumps that run for 20+ years in continuous operation.",
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: "Minimal Maintenance",
      description: "Simple construction with only two moving parts. Maintenance measured in hours per year, not days.",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Harshest Environments",
      description: "Handles corrosives, abrasives, high temperatures, and explosion-proof zones where other pumps fail.",
    },
  ];

  const applications = [
    "Chemical & Petrochemical",
    "Food Processing",
    "Mining",
    "Pharmaceutical",
    "Power Industry",
    "Wastewater Treatment",
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-12 lg:py-20 overflow-hidden border-b-4 border-[#dd191d]">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="/images/hero-background.png"
            alt="Industrial Pumps"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl">
            <h1 className="text-3xl lg:text-5xl font-bold mb-4 tracking-tight leading-tight">
              BUILT TO RUN FOR DECADES IN THE HARSHEST ENVIRONMENTS
            </h1>
            <p className="text-lg lg:text-xl mb-6 text-gray-200 leading-snug">
              Industrial-grade pneumatic pumps designed for minimal maintenance and maximum uptime. 
              When conventional pumps fail, Pitbull Pumps keep running.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/products"
                className="inline-flex items-center justify-center px-7 py-2.5 bg-[#dd191d] text-white font-semibold rounded hover:bg-[#b91519] transition-colors"
              >
                View Our Products
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center px-7 py-2.5 bg-white text-gray-900 font-semibold rounded hover:bg-gray-100 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-10 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2 uppercase tracking-wide">
              Built Different. Built to Last.
            </h2>
            <p className="text-base text-gray-600 max-w-3xl mx-auto">
              While other pumps require constant repairs and replacement, Pitbull Pumps deliver decades of reliable service.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-5 bg-white border border-gray-200 rounded shadow-sm">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-[#dd191d] text-white rounded mb-3">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-10 bg-white border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2 uppercase tracking-wide">
              Our Product Line
            </h2>
            <p className="text-base text-gray-600">
              Industry-leading pump solutions for every application.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((product, index) => (
              <Link
                key={index}
                href={product.href}
                className="bg-white border border-gray-300 rounded hover:border-[#dd191d] transition-all group overflow-hidden"
              >
                <div className="relative h-40 bg-gray-50 border-b border-gray-200">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain p-3"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#dd191d] transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3 leading-snug">{product.description}</p>
                  <div className="flex items-center text-[#dd191d] font-semibold text-sm">
                    Learn More
                    <ArrowRight className="ml-2 w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-10 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2 uppercase tracking-wide">
              Industries We Serve
            </h2>
            <p className="text-base text-gray-600">
              Trusted by leading companies across multiple industries.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-4xl mx-auto">
            {applications.map((app, index) => (
              <div
                key={index}
                className="flex items-center p-3 bg-white border border-gray-200 rounded"
              >
                <CheckCircle className="w-4 h-4 text-[#dd191d] mr-2 flex-shrink-0" />
                <span className="text-sm text-gray-800 font-medium">{app}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link
              href="/applications"
              className="inline-flex items-center text-[#dd191d] font-semibold hover:underline"
            >
              View All Industries
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#dd191d] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Stop Replacing Pumps. Start Running Them for Decades.
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Discover how our industrial-grade pneumatic pumps deliver unmatched longevity 
            and virtually maintenance-free operation in your harshest applications.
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

