import Link from 'next/link';
import { Newspaper, Calendar, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'News & Press Releases - Pitbull Pumps',
  description: 'Latest news, product announcements, and press releases from Pitbull Industrial Pumps.',
};

export default function NewsPage() {
  const pressReleases = [
    {
      date: 'December 2023',
      title: 'Pitbull Pumps Introduces Next-Generation Control Panel Series',
      excerpt: 'New pneumatic control panels feature advanced monitoring capabilities and improved reliability for industrial pump applications.',
      category: 'Product Launch',
    },
    {
      date: 'September 2023',
      title: 'Expanded Manufacturing Capacity Announced',
      excerpt: 'New facility addition increases production capacity by 40% to meet growing demand for pneumatic industrial pumps.',
      category: 'Company News',
    },
    {
      date: 'June 2023',
      title: 'Pitbull Pumps Receives Industry Safety Award',
      excerpt: 'Recognized for excellence in explosion-proof pump design and manufacturing for hazardous environments.',
      category: 'Awards',
    },
    {
      date: 'March 2023',
      title: 'New Partnership with Major Chemical Manufacturer',
      excerpt: 'Multi-year agreement to supply custom pumps for global chemical processing operations.',
      category: 'Partnerships',
    },
    {
      date: 'January 2023',
      title: 'Website Redesign Launches with Enhanced Resources',
      excerpt: 'New responsive design provides easier access to technical documentation and product information.',
      category: 'Company News',
    },
    {
      date: 'November 2022',
      title: 'Pitbull Pumps Expands Distribution Network',
      excerpt: 'New distributor partnerships extend coverage across southeastern United States.',
      category: 'Business',
    },
  ];

  const pitBulletins = [
    {
      issue: 'Issue 8 - Winter 2023',
      title: 'Cold Weather Pump Operations',
      topics: ['Winterization tips', 'Freeze protection', 'Cold weather maintenance'],
    },
    {
      issue: 'Issue 7 - Fall 2023',
      title: 'Optimizing Filter Press Performance',
      topics: ['Cycle efficiency', 'Pressure management', 'Cost reduction strategies'],
    },
    {
      issue: 'Issue 6 - Summer 2023',
      title: 'Pump Selection Guide',
      topics: ['Application analysis', 'Sizing calculations', 'Material selection'],
    },
    {
      issue: 'Issue 5 - Spring 2023',
      title: 'Preventive Maintenance Best Practices',
      topics: ['Inspection schedules', 'Component replacement', 'Performance monitoring'],
    },
    {
      issue: 'Issue 4 - Winter 2022',
      title: 'Handling Abrasive Slurries',
      topics: ['Material options', 'Wear prevention', 'Service life optimization'],
    },
    {
      issue: 'Issue 3 - Fall 2022',
      title: 'Energy Efficiency in Pump Systems',
      topics: ['Operating cost reduction', 'Air consumption', 'System optimization'],
    },
    {
      issue: 'Issue 2 - Summer 2022',
      title: 'Explosion-Proof Pump Applications',
      topics: ['Hazardous area classifications', 'Safety considerations', 'Compliance requirements'],
    },
    {
      issue: 'Issue 1 - Spring 2022',
      title: 'Introduction to Pneumatic Pumps',
      topics: ['Technology overview', 'Advantages vs. electric', 'Common applications'],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="flex items-center mb-6">
            <Newspaper className="h-12 w-12 mr-4" />
            <h1 className="text-5xl font-bold">News & Updates</h1>
          </div>
          <p className="text-xl text-gray-200 max-w-3xl">
            Stay informed about the latest product announcements, company news, and industry insights from Pitbull Industrial Pumps.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-16">
        {/* Press Releases */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Press Releases</h2>
          <div className="space-y-6">
            {pressReleases.map((release, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <Calendar className="h-4 w-4 text-gray-500 mr-2" />
                      <span className="text-sm text-gray-600">{release.date}</span>
                      <span className="ml-4 px-3 py-1 bg-red-100 text-red-600 text-xs font-semibold rounded-full">
                        {release.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{release.title}</h3>
                    <p className="text-gray-600">{release.excerpt}</p>
                  </div>
                </div>
                <button className="text-red-600 hover:text-red-700 font-semibold flex items-center mt-4">
                  Read Full Article
                  <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* PITBULLetin Newsletter */}
        <div className="mb-20">
          <div className="bg-gray-50 rounded-2xl p-8 mb-8">
            <h2 className="text-3xl font-bold mb-4 text-gray-900">The PITBULLetin Newsletter</h2>
            <p className="text-gray-600 mb-6">
              Our quarterly newsletter featuring technical articles, application spotlights, maintenance tips, and industry news. 
              Subscribe to receive the latest issue directly in your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
              />
              <button className="px-8 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold">
                Subscribe
              </button>
            </div>
          </div>

          <h3 className="text-2xl font-bold mb-6 text-gray-900">Past Issues</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pitBulletins.map((bulletin, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="mb-3">
                  <span className="text-sm text-gray-500">{bulletin.issue}</span>
                  <h4 className="font-bold text-lg text-gray-900 mt-1">{bulletin.title}</h4>
                </div>
                <ul className="space-y-1 mb-4">
                  {bulletin.topics.map((topic, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-start">
                      <span className="text-red-600 mr-2">•</span>
                      {topic}
                    </li>
                  ))}
                </ul>
                <button className="text-red-600 hover:text-red-700 font-semibold text-sm flex items-center">
                  Download PDF
                  <ArrowRight className="ml-2 h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Subscribe CTA */}
        <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Stay Connected</h2>
          <p className="text-xl mb-8 text-red-100 max-w-2xl mx-auto">
            Follow Pitbull Pumps for the latest product updates, technical insights, and industry news.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact-us"
              className="px-8 py-4 bg-white text-red-600 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
            >
              Contact Us
            </Link>
            <Link 
              href="/pitbull-pumps-news-signup"
              className="px-8 py-4 bg-red-800 text-white rounded-lg hover:bg-red-900 transition-colors font-semibold"
            >
              Newsletter Signup
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
