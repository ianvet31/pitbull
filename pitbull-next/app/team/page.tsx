import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, Linkedin } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Team | Pitbull Industrial Pumps",
  description: "Meet the experienced team behind Pitbull Industrial Pumps.",
};

export default function TeamPage() {
  const team = [
    {
      name: "Todd Sherwood",
      role: "President",
      image: "/images/team-todd.jpg",
      bio: "With decades of experience in industrial pump manufacturing and engineering, Todd leads Pitbull Pumps with a focus on innovation and customer satisfaction.",
    },
    {
      name: "Matt Vetter",
      role: "VP of Engineering",
      image: "/images/team-matt.jpg",
      bio: "Matt brings extensive expertise in pump design and application engineering, ensuring every Pitbull Pump meets the highest standards of quality and performance.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Our Team</h1>
          <p className="text-xl text-gray-300">
            Meet the experienced professionals behind Pitbull Industrial Pumps
          </p>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {team.map((member, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="relative h-80 bg-gray-200">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      {member.name}
                    </h2>
                    <p className="text-[#dd191d] font-semibold mb-4">{member.role}</p>
                    <p className="text-gray-700 leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Join Our Team
              </h2>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                We're always looking for talented individuals who are passionate about 
                industrial pumps and engineering excellence.
              </p>
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center px-8 py-3 bg-[#dd191d] text-white font-semibold rounded-md hover:bg-[#f6484c] transition-colors"
              >
                Contact Us About Careers
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-12">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Quality First</h3>
                <p className="text-gray-600">
                  We never compromise on quality. Every pump is built to the highest standards.
                </p>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Customer Focus</h3>
                <p className="text-gray-600">
                  Your success is our success. We work closely with customers to solve their challenges.
                </p>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Innovation</h3>
                <p className="text-gray-600">
                  We continuously improve our designs and processes to deliver better solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
