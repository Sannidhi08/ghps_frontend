import { Users, Award, BookOpen, GraduationCap, Heart, Calendar, MapPin } from 'lucide-react'

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50 py-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-200/30 via-emerald-200/20 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center py-24">
            <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-gray-900 via-blue-800 to-emerald-700 bg-clip-text text-transparent mb-6 drop-shadow-2xl">
              About GHPS Siddapura
            </h1>
            <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-xl px-8 py-4 rounded-3xl shadow-2xl border border-white/50 mb-8 mx-auto max-w-max">
              <Award className="w-8 h-8 text-yellow-500" />
              <span className="text-xl font-bold text-gray-800">District's #1 Primary School • Est. 1985</span>
            </div>
            <p className="text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-12">
              Transforming young minds through holistic education, moral values, and character building since 1985
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-emerald-50/50"></div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <div className="order-2 lg:order-1">
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-8 bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text">
                Our Journey
              </h2>
              <div className="space-y-8">
                <div className="group">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-all">
                      <Calendar className="w-7 h-7 text-white" />
                    </div>
                    <span className="text-2xl font-bold text-emerald-600">1985</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Foundation Established</h3>
                  <p className="text-xl text-gray-600 leading-relaxed">
                    GHPS Siddapura began with 25 students and a dream to provide quality primary education to rural children
                  </p>
                </div>

                <div className="group">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-all">
                      <Award className="w-7 h-7 text-white" />
                    </div>
                    <span className="text-2xl font-bold text-purple-600">2015</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">District Excellence Award</h3>
                  <p className="text-xl text-gray-600 leading-relaxed">
                    Recognized as the top primary school in Mangalore district for academic excellence
                  </p>
                </div>

                <div className="pt-8 border-t-2 border-emerald-100">
                  <p className="text-2xl font-bold text-gray-900 mb-4">Today</p>
                  <p className="text-xl text-gray-600 leading-relaxed">
                    Serving 2456 students with modern infrastructure, qualified faculty, and proven results
                  </p>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 relative">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                  alt="GHPS Siddapura Campus"
                  className="w-full h-[500px] object-cover rounded-3xl shadow-2xl border-8 border-white/70"
                />
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-emerald-500/20 rounded-3xl blur-xl -z-10 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-32 bg-white/50 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Mission */}
            <div className="group hover:shadow-2xl hover:-translate-y-4 transition-all duration-500 p-12 rounded-3xl bg-gradient-to-br from-blue-50 to-emerald-50 border border-blue-100 hover:border-blue-200">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-3xl flex items-center justify-center mb-8 shadow-2xl group-hover:scale-110 transition-all">
                <Heart className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-4xl font-black text-gray-900 mb-6">Our Mission</h3>
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                To nurture young minds with holistic education that builds academic excellence, 
                strong moral character, leadership skills, and lifelong learning passion in every child.
              </p>
              <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full mb-8"></div>
              <ul className="space-y-3 text-lg text-gray-600">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  Academic Excellence
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  Character Building
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  Leadership Development
                </li>
              </ul>
            </div>

            {/* Vision */}
            <div className="group hover:shadow-2xl hover:-translate-y-4 transition-all duration-500 p-12 rounded-3xl bg-gradient-to-br from-emerald-50 to-purple-50 border border-emerald-100 hover:border-emerald-200">
              <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-3xl flex items-center justify-center mb-8 shadow-2xl group-hover:scale-110 transition-all">
                <GraduationCap className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-4xl font-black text-gray-900 mb-6">Our Vision</h3>
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                To be the premier primary school that creates confident, compassionate, 
                and competent future leaders who make a positive impact on society.
              </p>
              <div className="h-1 w-24 bg-gradient-to-r from-emerald-500 to-purple-500 rounded-full mb-8"></div>
              <ul className="space-y-3 text-lg text-gray-600">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  Academic Leadership
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  Social Responsibility
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  Global Competence
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Infrastructure */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text mb-6">
              What Sets Us Apart
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our proven track record, expert faculty, and world-class facilities make GHPS Siddapura truly exceptional
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Principal */}
            <div className="group text-center p-8 rounded-3xl bg-white/70 backdrop-blur-xl border border-gray-100 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-3xl mx-auto mb-6 shadow-2xl flex items-center justify-center group-hover:scale-110 transition-all">
                <Users className="w-12 h-12 text-white" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-3">Expert Leadership</h4>
              <p className="text-gray-600 mb-4">
                Led by Principal Mrs. Lakshmi R. with 25+ years experience
              </p>
              <div className="text-emerald-600 font-bold text-lg">98% Retention Rate</div>
            </div>

            {/* Achievements */}
            <div className="group text-center p-8 rounded-3xl bg-white/70 backdrop-blur-xl border border-gray-100 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500">
              <div className="w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-3xl mx-auto mb-6 shadow-2xl flex items-center justify-center group-hover:scale-110 transition-all">
                <Award className="w-12 h-12 text-white" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-3">Academic Excellence</h4>
              <p className="text-gray-600 mb-4">District toppers for 8 consecutive years</p>
              <div className="text-yellow-600 font-bold text-lg">15+ State Awards</div>
            </div>

            {/* Infrastructure */}
            <div className="group text-center p-8 rounded-3xl bg-white/70 backdrop-blur-xl border border-gray-100 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500">
              <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl mx-auto mb-6 shadow-2xl flex items-center justify-center group-hover:scale-110 transition-all">
                <BookOpen className="w-12 h-12 text-white" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-3">Modern Facilities</h4>
              <p className="text-gray-600 mb-4">
                Smart classrooms, Labs, Library, Playground, Transport
              </p>
              <div className="text-purple-600 font-bold text-lg">5 Acres Campus</div>
            </div>

            {/* Community */}
            <div className="group text-center p-8 rounded-3xl bg-white/70 backdrop-blur-xl border border-gray-100 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500">
              <div className="w-24 h-24 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl mx-auto mb-6 shadow-2xl flex items-center justify-center group-hover:scale-110 transition-all">
                <MapPin className="w-12 h-12 text-white" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-3">Strong Community</h4>
              <p className="text-gray-600 mb-4">Active PTA and alumni network</p>
              <div className="text-emerald-600 font-bold text-lg">500+ Families</div>
            </div>
          </div>
        </div>
      </section>

    
    </div>
  )
}
