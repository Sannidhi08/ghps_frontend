export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto py-20 px-6">
      <div className="text-center mb-20">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
          Get In Touch
        </h1>
        <p className="text-xl text-gray-600">Ready to take the next step? Let's talk!</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 mb-16">
        {/* Contact Info */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">School Office</h3>
            <div className="space-y-4 text-lg">
              <div className="flex items-start">
                <span className="bg-blue-100 text-blue-600 p-2 rounded-xl mr-4 mt-1">📞</span>
                <div>
                  <p className="font-semibold">+91 80 1234 5678</p>
                  <p className="text-gray-500">Mon-Fri 9AM-5PM</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="bg-green-100 text-green-600 p-2 rounded-xl mr-4 mt-1">✉️</span>
                <div>
                  <p className="font-semibold">info@ghpssiddapura.edu</p>
                  <p className="text-gray-500">24/7 Support</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="bg-orange-100 text-orange-600 p-2 rounded-xl mr-4 mt-1">📍</span>
                <div>
                  <p className="font-semibold">Siddapura, Bengaluru</p>
                  <p className="text-gray-500">Karnataka 560064</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <a href="#" className="bg-blue-600 text-white p-4 rounded-xl text-center font-semibold hover:bg-blue-700">📱 WhatsApp</a>
            <a href="#" className="bg-green-600 text-white p-4 rounded-xl text-center font-semibold hover:bg-green-700">🗺️ Directions</a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Send Message</h3>
          <form className="space-y-6">
            <div>
              <input type="text" placeholder="Full Name" className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
            </div>
            <div>
              <input type="email" placeholder="Email Address" className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
            </div>
            <div>
              <input type="tel" placeholder="Phone Number" className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
            </div>
            <div>
              <textarea rows="4" placeholder="Your Message" className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-vertical"></textarea>
            </div>
            <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-8 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
