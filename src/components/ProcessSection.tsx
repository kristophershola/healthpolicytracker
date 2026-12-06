import { Brain, ChartBar, Search, Zap } from 'lucide-react';

export function ProcessSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl text-black">Our Process</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Simplify your approach to understanding government decisions—from
            monitoring to analysis to action—all in one place.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 hover:shadow-xl transition-shadow">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center text-xl font-bold flex-shrink-0">
                  1
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  How OpenPolicy Works
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                We monitor legislative activity across multiple sources and
                analyze it using artificial intelligence.
              </p>
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-lg p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <Search className="w-8 h-8 text-gray-700" />
                  <ChartBar className="w-8 h-8 text-gray-700" />
                </div>
                <div className="space-y-2">
                  <div className="h-2 bg-gray-200 rounded-full w-full" />
                  <div className="h-2 bg-gray-200 rounded-full w-3/4" />
                  <div className="h-2 bg-gray-200 rounded-full w-1/2" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 hover:shadow-xl transition-shadow">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center text-xl font-bold flex-shrink-0">
                  2
                </div>
                <h3 className="text-xl font-bold text-gray-900">Analyze</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Our AI models summarize policy information and deliver insights
                tailored to your industry.
              </p>
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-lg p-6 border border-blue-100">
                <div className="flex items-center gap-3 mb-4">
                  <Brain className="w-8 h-8 text-blue-600" />
                </div>
                <div className="space-y-3">
                  <div className="bg-white rounded p-3 border border-blue-200">
                    <div className="h-2 bg-blue-200 rounded w-full mb-2" />
                    <div className="h-2 bg-blue-100 rounded w-4/5" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 hover:shadow-xl transition-shadow">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center text-xl font-bold flex-shrink-0">
                  3
                </div>
                <h3 className="text-xl font-bold text-gray-900">Act</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Receive alerts and understand policy impacts before competitors.
              </p>
              <div className="bg-gradient-to-br from-green-50 to-white rounded-lg p-6 border border-green-100">
                <div className="flex items-center gap-3 mb-4">
                  <Zap className="w-8 h-8 text-green-600" />
                </div>
                <div className="space-y-2">
                  <div className="bg-green-100 rounded p-3">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-600 rounded-full" />
                      <div className="h-2 bg-green-200 rounded flex-1" />
                    </div>
                  </div>
                  <div className="bg-white rounded p-3 border border-green-200">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-gray-300 rounded-full" />
                      <div className="h-2 bg-gray-200 rounded flex-1" />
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
