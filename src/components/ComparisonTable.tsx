import { Check, X } from 'lucide-react';

const comparisons = [
  {
    others:
      'Traditional policy monitoring platforms are complex and difficult to manage.',
    openPolicy:
      'Provides a simple interface that summarizes complex legislation using AI.',
  },
  {
    others: 'Slow updates and manual tracking.',
    openPolicy: 'Real-time tracking with instant policy alerts.',
  },
  {
    others: 'High pricing for consulting-style intelligence.',
    openPolicy: 'Affordable AI-powered policy intelligence.',
  },
];

export function ComparisonTable() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl text-black">
            Others &amp; OpenPolicy
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Traditional approaches are slow and expensive. See how OpenPolicy
            compares.
          </p>
        </div>

        <div className="space-y-6 max-w-5xl mx-auto">
          {comparisons.map((item, idx) => (
            <div
              key={idx}
              className="grid md:grid-cols-2 gap-6 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden"
            >
              <div className="p-8 bg-gray-50">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0 mt-1">
                    <X className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Others</h3>
                    <p className="text-gray-600 leading-relaxed">
                      {item.others}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-white">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      OpenPolicy
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {item.openPolicy}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
