import { Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function FeatureSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-br from-gray-50 to-white p-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
                    <Sparkles className="w-5 h-5 text-black" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      AI Analysis
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                          <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">
                            Bill Summary Generated
                          </p>
                          <p className="text-xs text-gray-600 mt-1">
                            H.R. 1234 analyzed and summarized using AI
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-4 border border-gray-200">
                      <p className="text-sm text-gray-700 leading-relaxed">
                        This bill introduces new tax regulations affecting
                        corporations with revenues exceeding $500M. Key impacts
                        include quarterly reporting requirements and...
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600">Impact Level</p>
                        <p className="text-lg font-bold text-gray-900 mt-1">
                          High
                        </p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600">Timeline</p>
                        <p className="text-lg font-bold text-gray-900 mt-1">
                          90 days
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8 order-1 lg:order-2">
            <h2 className="text-4xl sm:text-5xl text-black leading-tight">
              Clarity Through AI-Powered Policy Intelligence
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              OpenPolicy simplifies how organizations interact with government
              decisions. Track bills in real time, get clear AI summaries, and
              understand exactly how policies impact your industry.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-black flex-shrink-0 mt-0.5" />
                <span className="text-base text-gray-700">
                  Real-time legislative tracking
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-black flex-shrink-0 mt-0.5" />
                <span className="text-base text-gray-700">
                  AI-powered bill summaries
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-black flex-shrink-0 mt-0.5" />
                <span className="text-base text-gray-700">
                  Industry specific insights
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-black flex-shrink-0 mt-0.5" />
                <span className="text-base text-gray-700">
                  Simple policy alerts
                </span>
              </li>
            </ul>
            <Button
              asChild
              className="bg-black text-white hover:bg-black/90 h-12 px-8 text-base"
            >
              <a href="mailto:dev.openpolicy@gmail.com,ashish.tandon@openpolicy.me">
                Talk to Us
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
