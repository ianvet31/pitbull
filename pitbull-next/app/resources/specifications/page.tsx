import Link from 'next/link';
import { Download, FileText } from 'lucide-react';

export const metadata = {
  title: 'Pump Specifications | Technical Data - Pitbull Pumps',
  description: 'Complete technical specifications for all Pitbull industrial pump models and pneumatic control panels.',
};

export default function SpecificationsPage() {
  const pumpSeries = [
    {
      series: 'S-Series: Submersible Sump Pumps',
      description: 'Heavy-duty submersible pumps for industrial sump and pit applications',
      models: [
        { model: 'S2C', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'S2S', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'S3C', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'S3S', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'S3X2S', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'S4C', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'S4S', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'S4X3S', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'S4X4C', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'S4X4S', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'S6C', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'S6S', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'S6X4C', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'S6X4S', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'S8C', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'S8S', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
      ],
    },
    {
      series: 'T-Series: Transfer Pumps',
      description: 'Pneumatic transfer pumps for challenging industrial applications',
      models: [
        { model: 'T2C', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'T2S', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'T3C', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'T3S', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'T4C', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'T4S', hp: 'TBD', flow: 'TBD', head: 'TBD', solids: 'TBD', temp: 'TBD' },
      ],
    },
    {
      series: 'F-Series: Filter Press Pumps',
      description: 'Specialized pumps for filter press and dewatering applications',
      models: [
        { model: 'F2C', hp: 'TBD', flow: 'TBD', pressure: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'F2S', hp: 'TBD', flow: 'TBD', pressure: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'F3C', hp: 'TBD', flow: 'TBD', pressure: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'F3S', hp: 'TBD', flow: 'TBD', pressure: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'F4C', hp: 'TBD', flow: 'TBD', pressure: 'TBD', solids: 'TBD', temp: 'TBD' },
        { model: 'F4S', hp: 'TBD', flow: 'TBD', pressure: 'TBD', solids: 'TBD', temp: 'TBD' },
      ],
    },
    {
      series: 'C-Series: Condensate Return Pumps',
      description: 'High-temperature pumps for boiler condensate recovery',
      models: [
        { model: 'C2C', hp: 'TBD', flow: 'TBD', head: 'TBD', temp: '350°F', application: 'Boiler Systems' },
        { model: 'C2S', hp: 'TBD', flow: 'TBD', head: 'TBD', temp: '350°F', application: 'Boiler Systems' },
        { model: 'C3C', hp: 'TBD', flow: 'TBD', head: 'TBD', temp: '350°F', application: 'Boiler Systems' },
        { model: 'C3S', hp: 'TBD', flow: 'TBD', head: 'TBD', temp: '350°F', application: 'Boiler Systems' },
        { model: 'C4C', hp: 'TBD', flow: 'TBD', head: 'TBD', temp: '350°F', application: 'Boiler Systems' },
        { model: 'C4S', hp: 'TBD', flow: 'TBD', head: 'TBD', temp: '350°F', application: 'Boiler Systems' },
      ],
    },
  ];

  const controlPanels = [
    {
      model: 'Single Pump - Simplex',
      description: 'Basic control for one pump operation',
      features: ['On/Off control', 'Level float switches', 'Manual reset', 'NEMA 4X enclosure'],
    },
    {
      model: 'Dual Pump - Duplex',
      description: 'Alternating control for two pumps',
      features: ['Lead/lag alternation', 'Automatic backup', 'High level alarm', 'NEMA 4X enclosure'],
    },
    {
      model: 'Triple Pump - Triplex',
      description: 'Three-pump control with rotation',
      features: ['Sequential staging', 'Failure backup', 'Remote monitoring ready', 'NEMA 4X enclosure'],
    },
    {
      model: 'High-Low Control',
      description: 'Dual-speed or dual-pump control based on level',
      features: ['Two-stage activation', 'Energy optimization', 'Adjustable levels', 'NEMA 4X enclosure'],
    },
    {
      model: 'Filter Press Control',
      description: 'Automated control for filter press cycles',
      features: ['Pressure monitoring', 'Cycle timing', 'Auto shutoff', 'Pressure gauges'],
    },
    {
      model: 'Custom Control Solutions',
      description: 'Engineered controls for specific applications',
      features: ['PLC integration', 'SCADA compatibility', 'Custom programming', 'Hazardous area rated'],
    },
  ];

  const materialOptions = [
    { material: 'Cast Iron', applications: 'General industrial, non-corrosive fluids' },
    { material: 'Stainless Steel 316', applications: 'Corrosive chemicals, food processing, pharmaceuticals' },
    { material: 'Hardened Alloy', applications: 'Abrasive slurries, mining, high-wear applications' },
    { material: 'Duplex Stainless', applications: 'Extreme corrosion resistance, chemical processing' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl font-bold mb-4">Technical Specifications</h1>
          <p className="text-xl text-gray-200">
            Complete technical data for all Pitbull pump models and control systems
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-16">
        {/* Pump Series Specifications */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Pump Model Specifications</h2>
          <div className="space-y-12">
            {pumpSeries.map((series, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-8">
                <h3 className="text-2xl font-bold text-red-600 mb-2">{series.series}</h3>
                <p className="text-gray-600 mb-6">{series.description}</p>
                <div className="overflow-x-auto">
                  <table className="w-full bg-white rounded-lg shadow">
                    <thead className="bg-gray-900 text-white">
                      <tr>
                        <th className="px-4 py-3 text-left">Model</th>
                        <th className="px-4 py-3 text-left">Power (HP)</th>
                        <th className="px-4 py-3 text-left">Flow Rate</th>
                        <th className="px-4 py-3 text-left">{series.series.includes('F-Series') ? 'Max Pressure' : 'Max Head'}</th>
                        <th className="px-4 py-3 text-left">{series.series.includes('C-Series') ? 'Max Temp' : 'Solids'}</th>
                        <th className="px-4 py-3 text-left">{series.series.includes('C-Series') ? 'Application' : 'Max Temp'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {series.models.map((model, idx) => (
                        <tr key={idx} className="hover:bg-gray-50">
                          <td className="px-4 py-3 font-semibold text-red-600">{model.model}</td>
                          <td className="px-4 py-3 text-gray-700">{model.hp}</td>
                          <td className="px-4 py-3 text-gray-700">{model.flow}</td>
                          <td className="px-4 py-3 text-gray-700">{model.head || model.pressure}</td>
                          <td className="px-4 py-3 text-gray-700">{model.solids || model.temp}</td>
                          <td className="px-4 py-3 text-gray-700">{model.temp || model.application}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Control Panels */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Pneumatic Control Panels</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {controlPanels.map((panel, index) => (
              <div key={index} className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-red-600 transition-colors">
                <h3 className="font-bold text-xl mb-2 text-gray-900">{panel.model}</h3>
                <p className="text-gray-600 mb-4 text-sm">{panel.description}</p>
                <ul className="space-y-2">
                  {panel.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm">
                      <span className="text-green-500 mr-2">✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Material Options */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Material Options</h2>
          <div className="bg-gray-50 rounded-lg p-8">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-300">
                  <th className="px-4 py-3 text-left text-gray-900 font-semibold">Material</th>
                  <th className="px-4 py-3 text-left text-gray-900 font-semibold">Typical Applications</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {materialOptions.map((option, index) => (
                  <tr key={index}>
                    <td className="px-4 py-4 font-semibold text-red-600">{option.material}</td>
                    <td className="px-4 py-4 text-gray-700">{option.applications}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* General Specifications */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">General Specifications</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-bold text-xl mb-4 text-gray-900">Operating Requirements</h3>
              <ul className="space-y-2 text-gray-700">
                <li><strong>Air Supply:</strong> 80-100 PSI compressed air</li>
                <li><strong>Air Quality:</strong> Clean, dry, oil-free recommended</li>
                <li><strong>Ambient Temperature:</strong> -20°F to 120°F</li>
                <li><strong>Noise Level:</strong> &lt;85 dBA at 3 feet</li>
              </ul>
            </div>
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-bold text-xl mb-4 text-gray-900">Certifications & Standards</h3>
              <ul className="space-y-2 text-gray-700">
                <li><strong>Hazardous Areas:</strong> Class I Div 1 & 2 compliant</li>
                <li><strong>Quality:</strong> ISO 9001:2015 certified manufacturing</li>
                <li><strong>Materials:</strong> ANSI/NSF 61 certified (food grade)</li>
                <li><strong>Enclosures:</strong> NEMA 4X rated control panels</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-12 text-center text-white">
          <FileText className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Need Detailed Specifications?</h2>
          <p className="text-xl mb-8 text-red-100">
            Download our complete technical catalog or contact us for specific model data sheets.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center px-8 py-4 bg-white text-red-600 rounded-lg hover:bg-gray-100 transition-colors font-semibold">
              <Download className="mr-2 h-5 w-5" />
              Download Full Catalog
            </button>
            <Link 
              href="/contact-us"
              className="px-8 py-4 bg-red-800 text-white rounded-lg hover:bg-red-900 transition-colors font-semibold"
            >
              Contact Technical Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
