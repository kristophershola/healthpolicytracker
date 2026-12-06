import { Calendar, ChartBar, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ProblemSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl sm:text-5xl text-black leading-tight">
              Policy Changes <br /> Are Hard to Track
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Staying on top of legislation is slow, complex and expensive.
              Organizations rely on manual research, scattered data, or costly
              consultants to interpret new policy developments.
            </p>
            <Button
              asChild
              className="bg-black text-white hover:bg-black/90 h-12 px-8 text-base"
            >
              <a href="mailto:dev.openpolicy@gmail.com,ashish.tandon@openpolicy.me">
                Get Started
              </a>
            </Button>
          </div>

          <div className="relative">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Tracking Overview
                  </h3>
                  <span className="text-sm text-gray-500">This month</span>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <Calendar className="w-6 h-6 text-gray-600 mb-2" />
                    <p className="text-2xl font-bold text-gray-900">147</p>
                    <p className="text-xs text-gray-600 mt-1">New Bills</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <TrendingUp className="w-6 h-6 text-gray-600 mb-2" />
                    <p className="text-2xl font-bold text-gray-900">23</p>
                    <p className="text-xs text-gray-600 mt-1">Urgent</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <ChartBar className="w-6 h-6 text-gray-600 mb-2" />
                    <p className="text-2xl font-bold text-gray-900">89</p>
                    <p className="text-xs text-gray-600 mt-1">Updates</p>
                  </div>
                </div>

                <div className="space-y-3 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Healthcare</span>
                    <div className="flex-1 mx-4 bg-gray-200 rounded-full h-2">
                      <div className="bg-black rounded-full h-2 w-3/4" />
                    </div>
                    <span className="text-sm font-medium text-gray-900">
                      75%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Technology</span>
                    <div className="flex-1 mx-4 bg-gray-200 rounded-full h-2">
                      <div className="bg-black rounded-full h-2 w-1/2" />
                    </div>
                    <span className="text-sm font-medium text-gray-900">
                      50%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Finance</span>
                    <div className="flex-1 mx-4 bg-gray-200 rounded-full h-2">
                      <div className="bg-black rounded-full h-2 w-2/3" />
                    </div>
                    <span className="text-sm font-medium text-gray-900">
                      67%
                    </span>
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
