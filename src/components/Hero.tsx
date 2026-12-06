import { CircleAlert, CircleCheck, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <h1 className="text-4xl sm:text-5xl text-black leading-tight">
              Track Health Commitments.
              <br />
              Measure Real Progress.
              <br />
              Demand Accountability.
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
              OpenPolicy helps organizations track legislation, understand
              regulatory changes, and act on policy developments with AI-powered
              insights.
            </p>
            <Button
              asChild
              className="bg-black text-white hover:bg-black/90 h-12 px-8 text-base"
            >
              <a
                href="https://forms.gle/ghz62YKA6Cjk2DJo7"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Early Access
              </a>
            </Button>
          </div>

          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-br from-gray-50 to-white p-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                    <h3 className="text-sm font-semibold text-gray-900">
                      Recent Bills
                    </h3>
                    <span className="text-xs text-gray-500">Last 7 days</span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-4 bg-red-50 rounded-lg border border-red-100">
                      <CircleAlert className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          H.R. 1234 - Tax Reform Act
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          Requires immediate attention
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200">
                      <FileText className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          S. 5678 - Privacy Protection
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          Under review
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200">
                      <CircleCheck className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          H.R. 9012 - Infrastructure Bill
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          No action needed
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
