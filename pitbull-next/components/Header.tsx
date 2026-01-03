"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, Search } from "lucide-react";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  const navigation = [
    { name: "Home", href: "/" },
    {
      name: "About",
      href: "/about",
      submenu: [{ name: "The Pitbull Team", href: "/team" }],
    },
    { name: "Technology", href: "/technology" },
    {
      name: "Products",
      href: "/products",
      submenu: [
        { name: "Industrial Submersible Pumps", href: "/products/submersible-pumps" },
        { name: "Pneumatic Transfer Pumps", href: "/products/transfer-pumps" },
        { name: "Industrial Filter Press Pumps", href: "/products/filter-press-pumps" },
        { name: "Condensate Return Pumps", href: "/products/hot-condensate-return-pumps" },
        { name: "Custom Pumps", href: "/products/custom-pumps" },
      ],
    },
    {
      name: "Resources",
      href: "/resources",
      submenu: [
        { name: "Application Data Sheets", href: "/resources/application-data-sheets" },
        { name: "Specifications", href: "/resources/specifications" },
        { name: "Blog", href: "/blog" },
        { name: "News", href: "/resources/news" },
        { name: "Case Studies", href: "/case-studies" },
      ],
    },
    {
      name: "Applications",
      href: "/applications",
      submenu: [
        { name: "Automotive", href: "/applications/automotive" },
        { name: "Chemical and Petrochemical", href: "/applications/chemical-petrochemical" },
        { name: "Food Processing", href: "/applications/food-processing-meat-packing-poultry" },
        { name: "General Industrial", href: "/applications/general-industrial" },
        { name: "Grain Processing", href: "/applications/grain-processing" },
        { name: "Metal Finishing and Plating", href: "/applications/metal-finishing-plating" },
        { name: "Mining", href: "/applications/mining" },
        { name: "Pharmaceutical", href: "/applications/pharmaceutical" },
        { name: "Power Industry", href: "/applications/power-industry" },
        { name: "Pulp, Paper and Wood Products", href: "/applications/pulp-paper-wood-products" },
        { name: "Steel and Metal Refining", href: "/applications/steel-metal-refining" },
        { name: "Water and Wastewater Treatment", href: "/applications/water-wastewater-treatment" },
        { name: "Other", href: "/applications/other" },
      ],
    },
    {
      name: "Contact Us",
      href: "/contact-us",
      submenu: [{ name: "News Sign-up", href: "/news-signup" }],
    },
  ];

  return (
    <header className="bg-white border-b-2 border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between py-2.5">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/logo.png"
              alt="Pitbull Pumps Logo"
              width={180}
              height={50}
              priority
              className="h-10 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navigation.map((item) => (
              <div
                key={item.name}
                className="relative group"
                onMouseEnter={() => item.submenu && setActiveSubmenu(item.name)}
                onMouseLeave={() => setActiveSubmenu(null)}
              >
                <Link
                  href={item.href}
                  className="text-gray-700 hover:text-[#dd191d] font-semibold text-sm transition-colors inline-block py-2 uppercase tracking-wide"
                >
                  {item.name}
                </Link>
                {item.submenu && activeSubmenu === item.name && (
                  <div 
                    className="absolute left-0 pt-0 w-64 z-50"
                    onMouseEnter={() => setActiveSubmenu(item.name)}
                    onMouseLeave={() => setActiveSubmenu(null)}
                  >
                    <div className="bg-white shadow-lg rounded-md py-2 mt-0">
                      {item.submenu.map((subitem) => (
                        <Link
                          key={subitem.name}
                          href={subitem.href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#dd191d] hover:text-white transition-colors"
                        >
                          {subitem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Search and Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <button className="text-gray-700 hover:text-[#dd191d] transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button
              className="lg:hidden text-gray-700"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden pb-4">
            {navigation.map((item) => (
              <div key={item.name} className="py-2">
                <Link
                  href={item.href}
                  className="block text-gray-700 hover:text-[#dd191d] font-medium"
                  onClick={() => !item.submenu && setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
                {item.submenu && (
                  <div className="pl-4 mt-2 space-y-2">
                    {item.submenu.map((subitem) => (
                      <Link
                        key={subitem.name}
                        href={subitem.href}
                        className="block text-sm text-gray-600 hover:text-[#dd191d]"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {subitem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
