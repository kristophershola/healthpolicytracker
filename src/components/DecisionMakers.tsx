import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function DecisionMakers() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl sm:text-5xl text-black leading-tight">
              Designed for Decision Makers
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Whether you&apos;re in compliance, strategy, or public affairs,
              OpenPolicy gives your team the visibility needed to act quickly
              and with confidence.
            </p>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
                Use Cases
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-black flex-shrink-0 mt-0.5" />
                  <span className="text-base text-gray-700">
                    Corporate policy monitoring
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-black flex-shrink-0 mt-0.5" />
                  <span className="text-base text-gray-700">
                    Lobbying &amp; public affairs
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-black flex-shrink-0 mt-0.5" />
                  <span className="text-base text-gray-700">
                    Law firms monitoring legislation
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-black flex-shrink-0 mt-0.5" />
                  <span className="text-base text-gray-700">
                    Vendors monitoring government activity
                  </span>
                </li>
              </ul>
            </div>

            <Button
              asChild
              className="bg-black text-white hover:bg-black/90 h-12 px-8 text-base"
            >
              <a
                href="https://forms.gle/ghz62YKA6Cjk2DJo7"
                target="_blank"
                rel="noopener noreferrer"
              >
                Partner
              </a>
            </Button>
          </div>

          <div className="relative">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">
                    What policies interest you?
                  </h3>
                  <span className="text-xs text-gray-500">Step 1 of 4</span>
                </div>

                <div className="space-y-3">
                  <button className="w-full text-left p-4 bg-black text-white rounded-lg hover:bg-black/90 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Legislation</span>
                      <Check className="w-5 h-5" />
                    </div>
                  </button>
                  <button className="w-full text-left p-4 bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
                    <span className="font-medium text-gray-900">
                      Regulations
                    </span>
                  </button>
                  <button className="w-full text-left p-4 bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
                    <span className="font-medium text-gray-900">
                      Government announcements
                    </span>
                  </button>
                  <button className="w-full text-left p-4 bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
                    <span className="font-medium text-gray-900">Notices</span>
                  </button>
                </div>

                <div className="flex gap-2 pt-4">
                  <div className="h-1 bg-black rounded-full flex-1" />
                  <div className="h-1 bg-gray-200 rounded-full flex-1" />
                  <div className="h-1 bg-gray-200 rounded-full flex-1" />
                  <div className="h-1 bg-gray-200 rounded-full flex-1" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
