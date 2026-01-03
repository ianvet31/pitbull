import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#1a1a1a] text-white border-t-4 border-[#dd191d]">
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Company Info */}
          <div>
            <h3 className="text-[#eaeaea] text-sm font-semibold uppercase mb-4">
              About Pitbull Pumps
            </h3>
            <p className="text-[#cccccc] text-sm leading-relaxed">
              We manufacture rugged industrial pumps with a unique and simple design. 
              Our reliable products can handle the difficult applications in many industries.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#eaeaea] text-sm font-semibold uppercase mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-white hover:text-[#dd191d] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-white hover:text-[#dd191d] transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/applications" className="text-white hover:text-[#dd191d] transition-colors">
                  Applications
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-white hover:text-[#dd191d] transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="text-white hover:text-[#dd191d] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-[#eaeaea] text-sm font-semibold uppercase mb-4">
              Our Products
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/products/submersible-pumps" className="text-white hover:text-[#dd191d] transition-colors">
                  Submersible Pumps
                </Link>
              </li>
              <li>
                <Link href="/products/transfer-pumps" className="text-white hover:text-[#dd191d] transition-colors">
                  Transfer Pumps
                </Link>
              </li>
              <li>
                <Link href="/products/filter-press-pumps" className="text-white hover:text-[#dd191d] transition-colors">
                  Filter Press Pumps
                </Link>
              </li>
              <li>
                <Link href="/products/hot-condensate-return-pumps" className="text-white hover:text-[#dd191d] transition-colors">
                  Condensate Return Pumps
                </Link>
              </li>
              <li>
                <Link href="/products/custom-pumps" className="text-white hover:text-[#dd191d] transition-colors">
                  Custom Pumps
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-[#eaeaea] text-sm font-semibold uppercase mb-4">
              Contact Information
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-[#dd191d] mt-1 flex-shrink-0" />
                <p className="text-[#cccccc]">
                  Pitbull Industrial Pumps<br />
                  Industrial Pump Manufacturer
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-[#dd191d] flex-shrink-0" />
                <a href="tel:+1234567890" className="text-white hover:text-[#dd191d] transition-colors">
                  (123) 456-7890
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-[#dd191d] flex-shrink-0" />
                <a href="mailto:info@pitbullpumps.com" className="text-white hover:text-[#dd191d] transition-colors">
                  info@pitbullpumps.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-[#cccccc] text-sm">
            © {new Date().getFullYear()} Pitbull Industrial Pumps. All rights reserved. |{" "}
            <Link href="/privacy-policy" className="hover:text-[#dd191d] transition-colors">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
