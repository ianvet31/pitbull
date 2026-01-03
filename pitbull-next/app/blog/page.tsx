import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog | Pitbull Industrial Pumps",
  description: "Expert insights, maintenance tips, and industry news from Pitbull Industrial Pumps.",
};

export default function BlogPage() {
  // Sample blog posts - in production, these would come from a CMS or database
  const blogPosts = [
    {
      title: "Understanding Industrial Sump Pump Selection",
      excerpt:
        "Learn the key factors to consider when selecting an industrial sump pump for your facility, including flow rate, head pressure, and material compatibility.",
      date: "2024-12-15",
      readTime: "5 min read",
      slug: "industrial-sump-pump-selection",
      image: "/images/blog/sump-pump-solids.jpg",
    },
    {
      title: "Pneumatic vs Electric Pumps: Which is Right for Your Application?",
      excerpt:
        "Explore the advantages and disadvantages of pneumatic and electric pumps to make an informed decision for your specific industrial application.",
      date: "2024-12-01",
      readTime: "6 min read",
      slug: "pneumatic-vs-electric-pumps",
      image: "/images/products/transfer-pump.jpg",
    },
    {
      title: "Maintenance Best Practices for Industrial Submersible Pumps",
      excerpt:
        "Maximize pump life and minimize downtime with these proven maintenance strategies for industrial submersible pumps.",
      date: "2024-11-15",
      readTime: "7 min read",
      slug: "submersible-pump-maintenance",
      image: "/images/products/submersible-pump.jpg",
    },
    {
      title: "The Physics of Industrial Pumps: Understanding Pump Curves",
      excerpt:
        "A comprehensive guide to reading and interpreting pump performance curves to optimize your pumping system.",
      date: "2024-11-01",
      readTime: "8 min read",
      slug: "physics-of-industrial-pumps",
      image: "/images/blog/pump-water.jpg",
    },
    {
      title: "Handling Solids in Industrial Pump Applications",
      excerpt:
        "Discover how to select and maintain pumps that can reliably handle suspended solids and abrasive materials.",
      date: "2024-10-15",
      readTime: "6 min read",
      slug: "handling-solids-industrial-pumps",
      image: "/images/blog/sump-pump-solids.jpg",
    },
    {
      title: "Energy Efficiency in Industrial Pumping Systems",
      excerpt:
        "Learn strategies to reduce energy consumption and operating costs in your industrial pumping systems.",
      date: "2024-10-01",
      readTime: "5 min read",
      slug: "energy-efficiency-pumping-systems",
      image: "/images/products/product-group.png",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Blog</h1>
          <p className="text-xl text-gray-300">
            Expert insights and industry knowledge from the Pitbull Pumps team
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article
                key={index}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative h-48 bg-gray-200">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3 hover:text-[#dd191d] transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-[#dd191d] font-semibold hover:underline"
                  >
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
