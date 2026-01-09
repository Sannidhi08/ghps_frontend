import { useState, useEffect } from 'react'
import { ArrowRight, Calendar, Users, Award, BookOpen, MapPin } from 'lucide-react'

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [stats, setStats] = useState({ students: 0, teachers: 0, years: 0 })

  const slides = [
    {
      title: "Excellence in Education",
      subtitle: "Nurturing Future Leaders Since 1985",
      description: "Join our legacy of academic excellence and holistic development at GHPS Siddapura",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&fit=crop&w=2070&q=80",
      gradient: "from-blue-600 to-purple-700"
    },
    {
      title: "Modern Learning Environment",
      subtitle: "Innovation Meets Tradition",
      description: "State-of-the-art facilities combined with time-tested teaching methods",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&fit=crop&w=2070&q=80", 
      gradient: "from-emerald-600 to-teal-600"
    },
    {
      title: "Holistic Development",
      subtitle: "Beyond Academics",
      description: "Sports, arts, and leadership programs for complete personality development",
      image: "https://images.unsplash.com/photo-1516979187457-637a1ec799b4?ixlib=rb-4.0.3&fit=crop&w=2070&q=80",
      gradient: "from-orange-500 to-red-600"
    }
  ]

  // Animate stats counter
  useEffect(() => {
    const animateStats = () => {
      setStats({
        students: 2456,
        teachers: 45,
        years: 41
      })
    }
    const timer = setTimeout(animateStats, 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,_var(--tw-gradient-stops))] from-blue-200/30 via-transparent to-transparent"></div>
        
        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 items-center gap-12">
            {/* Left Content */}
            <div className="lg:pt-8">
              <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-xl px-6 py-3 rounded-3xl shadow-xl border mb-8">
                <div className="w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"></div>
                <span className="text-lg font-semibold text-gray-700">🏆 Ranked #1 Primary School in District</span>
              </div>
              
              <h1 className={`text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r ${slides[currentSlide].gradient} bg-clip-text text-transparent leading-tight`}>
                {slides[currentSlide].title}
              </h1>
              
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
                {slides[currentSlide].subtitle}
              </h2>
              
              <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-lg">
                {slides[currentSlide].description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <a 
                  href="/admissions" 
                  className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-3xl hover:-translate-y-1 transition-all duration-300 flex items-center gap-3 hover:from-blue-700 hover:to-purple-700"
                >
                  Start Your Journey
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a 
                  href="/events" 
                  className="border-3 border-gray-200 text-gray-800 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-gray-50 hover:border-gray-300 transition-all duration-300 flex items-center gap-3 backdrop-blur-sm"
                >
                  View Events
                  <span className="w-2 h-2 bg-current rounded-full group-hover:animate-ping"></span>
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 mb-8">
                <div className="text-center p-6 bg-white/60 backdrop-blur-xl rounded-2xl border border-white/50">
                  <div className="text-4xl font-black text-blue-600 mb-2">
                    {stats.students.toLocaleString()}
                  </div>
                  <div className="text-gray-700 font-semibold">Happy Students</div>
                </div>
                <div className="text-center p-6 bg-white/60 backdrop-blur-xl rounded-2xl border border-white/50">
                  <div className="text-4xl font-black text-emerald-600 mb-2">{stats.teachers}</div>
                  <div className="text-gray-700 font-semibold">Expert Teachers</div>
                </div>
                <div className="text-center p-6 bg-white/60 backdrop-blur-xl rounded-2xl border border-white/50">
                  <div className="text-4xl font-black text-purple-600 mb-2">{stats.years}</div>
                  <div className="text-gray-700 font-semibold">Years of Excellence</div>
                </div>
              </div>
            </div>

            {/* Right Image - HERO SLIDER */}
            <div className="relative">
              <img
                src={slides[currentSlide].image}
                alt="School Hero"
                className="w-full h-[600px] object-cover rounded-3xl shadow-2xl border-4 border-white/50"
              />
              {/* Slide Indicator */}
              <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 flex gap-2 bg-white/90 backdrop-blur-xl px-6 py-3 rounded-2xl shadow-2xl">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      currentSlide === index
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 scale-125 shadow-lg'
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 -mt-20 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-200/20 via-blue-200/10 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">
              Why Choose GHPS Siddapura?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover what makes us the preferred choice for quality primary education
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group bg-white/70 backdrop-blur-xl p-10 rounded-3xl border border-white/50 hover:shadow-2xl hover:-translate-y-4 transition-all duration-500 hover:bg-white">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-all">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Expert Faculty</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                45+ qualified teachers with 10+ years experience, trained in modern teaching methodologies
              </p>
            </div>

            <div className="group bg-white/70 backdrop-blur-xl p-10 rounded-3xl border border-white/50 hover:shadow-2xl hover:-translate-y-4 transition-all duration-500 hover:bg-white">
              <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-all">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Proven Results</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                98% pass rate, District toppers for 5 consecutive years, National award recipient
              </p>
            </div>

            <div className="group bg-white/70 backdrop-blur-xl p-10 rounded-3xl border border-white/50 hover:shadow-2xl hover:-translate-y-4 transition-all duration-500 hover:bg-white">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-all">
                <BookOpen className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Modern Curriculum</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                CBSE aligned curriculum with STEM, Arts, Sports & Digital Literacy programs
              </p>
            </div>

            <div className="group bg-white/70 backdrop-blur-xl p-10 rounded-3xl border border-white/50 hover:shadow-2xl hover:-translate-y-4 transition-all duration-500 hover:bg-white lg:col-span-2 md:col-span-2">
              <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-all">
                <MapPin className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">World-Class Infrastructure</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Smart classrooms, Science & Computer labs, Library with 5000+ books, Playground, Auditorium, Bus facility
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
