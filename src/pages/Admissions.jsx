export default function Admissions() {
  return (
    <div className="max-w-4xl mx-auto py-20 px-6">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-6">
          Admissions Open
        </h1>
        <p className="text-xl text-gray-600">Join our vibrant community of learners</p>
      </div>

      <div class="grid md:grid-cols-2 gap-12 mb-16">
        <div class="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">Eligibility</h2>
          <ul class="space-y-3 text-lg text-gray-700">
            <li class="flex items-start">
              <span class="bg-green-100 text-green-600 w-6 h-6 rounded-full flex-shrink-0 mt-0.5 mr-3 font-bold text-sm">✓</span>
              LKG to Class 10
            </li>
            <li class="flex items-start">
              <span class="bg-green-100 text-green-600 w-6 h-6 rounded-full flex-shrink-0 mt-0.5 mr-3 font-bold text-sm">✓</span>
              Age 3+ for LKG
            </li>
            <li class="flex items-start">
              <span class="bg-green-100 text-green-600 w-6 h-6 rounded-full flex-shrink-0 mt-0.5 mr-3 font-bold text-sm">✓</span>
              Transfer Certificate required
            </li>
          </ul>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">Important Dates</h2>
          <div class="space-y-4">
            <div class="flex justify-between p-4 bg-blue-50 rounded-xl">
              <span>Application Start</span>
              <span class="font-semibold">1st Jan 2026</span>
            </div>
            <div class="flex justify-between p-4 bg-yellow-50 rounded-xl">
              <span>Entrance Test</span>
              <span class="font-semibold">15th Feb 2026</span>
            </div>
            <div class="flex justify-between p-4 bg-red-50 rounded-xl">
              <span>Last Date</span>
              <span class="font-semibold">28th Feb 2026</span>
            </div>
          </div>
        </div>
      </div>

      <div class="text-center">
        <a href="mailto:admissions@ghpssiddapura.edu" class="bg-green-600 text-white px-12 py-5 text-xl rounded-2xl font-bold hover:bg-green-700 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
          Apply Now →
        </a>
      </div>
    </div>
  )
}
