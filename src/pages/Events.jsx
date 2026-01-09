import { useState, useEffect } from 'react'
import { Calendar, MapPin, Search } from 'lucide-react'

// ✅ FIXED: Environment variable support like EventsManagement.jsx
const API_BASE = import.meta.env.VITE_API_URL 
  ? `${import.meta.env.VITE_API_URL}/api/events`
  : 'http://localhost:5000/api/events'

export default function Events() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredEvents, setFilteredEvents] = useState([])

  // ✅ FIXED: Use API_BASE instead of hardcoded localhost
  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      console.log('🔄 Fetching events from:', API_BASE) // ✅ Debug log
      const response = await fetch(API_BASE)
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const data = await response.json()
      console.log('✅ Events loaded:', data) // ✅ Debug log
      setEvents(data)
      setFilteredEvents(data)
    } catch (error) {
      console.error('❌ Error fetching events:', error)
    } finally {
      setLoading(false)
    }
  }

  // Filter events by title/description
  useEffect(() => {
    const filtered = events.filter(event =>
      event.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredEvents(filtered)
  }, [searchTerm, events])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-100 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-2 border-emerald-600 mx-auto mb-8"></div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Loading Events</h2>
          <p className="text-gray-600">Fetching upcoming events from our calendar...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-100 py-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 bg-white/60 backdrop-blur-xl px-8 py-4 rounded-3xl shadow-xl mb-8">
            <Calendar className="w-12 h-12 text-emerald-600" />
            <div>
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                Upcoming Events
              </h1>
              <p className="text-2xl text-gray-700 mt-2 font-medium">Don't miss out!</p>
            </div>
          </div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Join us for exciting school events, celebrations, and community gatherings at GHPS Siddapura
          </p>
        </div>

        {/* Search */}
        <div className="mb-16 max-w-2xl mx-auto">
          <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-1 shadow-2xl border border-white/50 group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400 group-hover:text-gray-600 transition-colors" />
            <input
              type="text"
              placeholder="Search events by title or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-16 pr-6 py-5 bg-transparent border-none focus:ring-2 focus:ring-emerald-500 rounded-2xl text-lg placeholder-gray-500"
            />
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {filteredEvents.length === 0 ? (
            <div className="col-span-full text-center py-32 md:py-48">
              <div className="w-32 h-32 bg-gradient-to-br from-gray-200 to-gray-300 rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-2xl">
                <Calendar className="w-12 h-12 text-gray-500" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">No Events Found</h3>
              <p className="text-xl text-gray-600 max-w-lg mx-auto">
                {searchTerm ? `No events match "${searchTerm}"` : 'No upcoming events. Check back soon!'}
              </p>
            </div>
          ) : (
            filteredEvents.map((event) => (
              <div
                key={event._id}
                className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:scale-[1.02] cursor-pointer border border-gray-100"
              >
                {/* Event Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300/10b981/ffffff?text=Event+Image'
                    }}
                  />
                  {/* Date Badge */}
                  <div className="absolute top-6 left-6 bg-emerald-600 text-white px-4 py-2 rounded-2xl font-bold text-sm shadow-lg">
                    {new Date(event.date).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </div>
                </div>

                {/* Event Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 line-clamp-2 group-hover:text-emerald-600 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6 line-clamp-3 text-lg">
                    {event.description}
                  </p>
                  
                  <div className="flex items-center gap-3 text-sm text-gray-500 mb-6">
                    <Calendar className="w-5 h-5" />
                    <span>{new Date(event.date).toLocaleDateString('en-IN')}</span>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-3xl font-bold text-emerald-600">Join Now</span>
                    <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-500 rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all group-hover:scale-110">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Stats */}
        <div className="text-center">
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-10 shadow-2xl border border-white/50 max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              {filteredEvents.length} {filteredEvents.length === 1 ? 'Event' : 'Events'} {searchTerm ? 'Found' : 'Upcoming'}
            </h3>
            <p className="text-xl text-gray-600">
              {searchTerm ? `Showing results for "${searchTerm}"` : 'Stay tuned for more exciting events!'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
