import Link from 'next/link';
import { CheckCircle, FileText } from 'lucide-react';

export const metadata = {
  title: 'Food Processing Industry Applications | Pitbull Pumps',
  description: 'Industrial pumps for food processing, meat packing and poultry processing. Handles stringy, sticky debris without clogging.',
};

export default function FoodProcessingPage() {
  const applications = [
    'Food processing',
    'Pre-USDA bulk wet fruits and vegetable wash and handling',
    'Fruit and vegetable waste',
    'Hot Oil',
    'Flavor coatings',
    'Shear sensitive transfer; live fish, shell fish',
    'Meat packing',
    'Blood, offal and rendering waste',
    'Fats',
    'Chicken offals',
    'Float',
    'Paunch waste',
    'Cheese, whey and water',
    'Perishables; fruit, live fish, live shrimp, vegetables',
    'Packing plant waste',
    'Grain/food transfer',
    'Grain handling area sumps',
    'Condensate return pumps',
    'Corrosives sumps',
    'Solids handling effluent transfer including cans',
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-10 border-b-4 border-[#dd191d] border-b-4 border-[#dd191d] border-b border-gray-200">
        <div className="container mx-auto px-6">
          <h1 className="text-3xl font-bold mb-2 uppercase tracking-wide">Industry Applications: Food Processing, Meat Packing & Poultry</h1>
          <p className="text-base text-gray-200">
            Reliable pumps that handle food debris without clogging
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-10 border-b border-gray-200">
        {/* Description */}
        <div className="max-w-4xl mb-10">
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Food processing, meat packing and poultry processing plants need reliable industrial sump and transfer pumps that can handle runoff solids that may be stringy, large, sticky, caustic, oily, or contain food, animal and packaging debris. Pitbull pneumatic displacement pumps have a{' '}
              <Link href="/technology" className="text-red-600 hover:text-red-700">
                unique design
              </Link>{' '}
              that can pump food processing debris without clogging. Our food processing pumps are manufactured in the United States from high-quality materials, ensuring you're left with a pump that will last for years to come.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              The pumps are pneumatic, which means there's no need for motors or their controls. The simple design has a hollow chamber and two check valves, so there are no impellers, diaphragms, or seals. The hollow chamber with full pipe diameter passageways make it easy for solids such as food stuffs and animal byproducts to pass through.
            </p>
          </div>
        </div>

        {/* Applications List */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-6 uppercase text-gray-900">
            What Food Processing Applications Can Pitbull Pumps Handle?
          </h2>
          <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
            {applications.map((app, index) => (
              <div key={index} className="flex items-start">
                <CheckCircle className="h-6 w-6 text-red-600 mr-3 flex-shrink-0 mt-1" />
                <span className="text-gray-700">{app}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Food Processing Pump Solutions</h2>
          <p className="text-xl mb-8 text-red-100">
            Contact us for more information about our food processing pumps or submit an application data sheet.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact-us"
              className="px-8 py-4 bg-white text-red-600 rounded-lg hover:bg-gray-100 transition-colors font-semibold inline-flex items-center justify-center"
            >
              Contact Us
            </Link>
            <Link
              href="/resources/application-data-sheets"
              className="px-8 py-4 bg-red-800 text-white rounded-lg hover:bg-red-900 transition-colors font-semibold inline-flex items-center justify-center"
            >
              <FileText className="w-4 h-4 mr-2" />
              Submit Data Sheet
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
