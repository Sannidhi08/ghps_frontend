import { 
  Facebook, Twitter, Youtube, Phone, Mail, MapPin, GraduationCap 
} from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-black text-white border-t-4 border-emerald-500">
      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Compact 4-column grid */}
        <div className="grid md:grid-cols-4 gap-8 mb-4"> {/* ← mb-4 = TINY gap */}
          
          {/* Logo */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-xl flex items-center justify-center shadow-md">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">GHPS Siddapura</h4>
                <p className="text-xs text-emerald-400 font-bold">EST. 1985</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-sm font-bold text-white mb-3 uppercase tracking-wider">Quick Links</h5>
            <ul className="space-y-2 text-xs text-gray-300">
              <li><a href="/" className="hover:text-white hover:translate-x-1 transition-all block">Home</a></li>
              <li><a href="/about" className="hover:text-white hover:translate-x-1 transition-all block">About</a></li>
              <li><a href="/admissions" className="hover:text-white hover:translate-x-1 transition-all block">Admissions</a></li>
              <li><a href="/gallery" className="hover:text-white hover:translate-x-1 transition-all block">Gallery</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="text-sm font-bold text-white mb-3 uppercase tracking-wider">Contact</h5>
            <div className="space-y-2 text-xs text-gray-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <span>Siddapura, Mangaluru<br/><span className="text-gray-400">Karnataka 575007</span></span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span>+91 824 256 7890</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-purple-400 flex-shrink-0" />
                <a href="mailto:info@ghpssiddapura.edu.in" className="hover:text-white">info@ghpssiddapura.edu.in</a>
              </div>
            </div>
          </div>

          {/* Social + Newsletter */}
          <div>
            <div className="mb-4">
              <h5 className="text-sm font-bold text-white mb-3 uppercase tracking-wider">Follow Us</h5>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 hover:scale-105 transition-all shadow-md">
                  <Facebook className="w-4 h-4 text-white" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 hover:scale-105 transition-all shadow-md">
                  <Twitter className="w-4 h-4 text-white" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 hover:scale-105 transition-all shadow-md">
                  <Youtube className="w-4 h-4 text-white" />
                </a>
              </div>
            </div>
            
            <div className="bg-white/5 rounded-lg p-3 border border-white/10">
              <div className="flex gap-1">
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="flex-1 bg-white/5 border border-white/20 rounded px-3 py-2 text-xs text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-white/20"
                />
                <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-2 rounded text-xs font-bold whitespace-nowrap shadow-md hover:shadow-lg transition-all">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright - MINIMAL GAP */}
        <div className="border-t border-gray-800 pt-3 text-center text-xs text-gray-400 -mx-4 px-4"> {/* ← pt-3 = tiny gap */}
          <p>© {new Date().getFullYear()} GHPS Siddapura. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
