import { useState, useEffect } from 'react'
import { CalendarPlus, Trash2, Edit3, Eye, X } from 'lucide-react'

const API_BASE = import.meta.env.VITE_API_URL 
  ? `${import.meta.env.VITE_API_URL}/api/events`
  : 'http://localhost:5000/api/events'
  // Your backend port 5000

export default function EventsManagement() {
  const [events, setEvents] = useState([])
  const [formData, setFormData] = useState({
    title: '',
    image: null,
    description: '',
    date: ''
  })
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(false)

  // Fetch events
  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      console.log('🔄 Fetching events from:', API_BASE)
      const response = await fetch(API_BASE)
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const data = await response.json()
      console.log('✅ Events data:', data)
      setEvents(data)
    } catch (error) {
      console.error('❌ Fetch events error:', error)
    }
  }

  const handleFileChange = (e) => {
    setFormData({ ...formData, image: e.target.files[0] })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    const url = editingId ? `${API_BASE}/${editingId}` : API_BASE
    const method = editingId ? 'PUT' : 'POST'

    console.log('🚀 Submitting event:', { url, method, formData })

    const formDataToSend = new FormData()
    formDataToSend.append('title', formData.title)
    formDataToSend.append('description', formData.description)
    formDataToSend.append('date', formData.date)
    if (formData.image) {
      formDataToSend.append('image', formData.image)
    }

    try {
      const response = await fetch(url, {
        method,
        body: formDataToSend,
      })

      console.log('📥 Response:', response.status, response.ok)

      if (!response.ok) {
        const errorText = await response.text()
        console.error('❌ Server error:', response.status, errorText)
        alert(`Error: ${response.status} - ${errorText}`)
        return
      }

      const result = await response.json()
      console.log('✅ Event saved:', result)

      setFormData({ title: '', image: null, description: '', date: '' })
      setEditingId(null)
      setShowForm(false)
      fetchEvents()
    } catch (error) {
      console.error('❌ Network error:', error)
      alert('Network error - check if backend is running on port 5000')
    } finally {
      setLoading(false)
    }
  }

  const deleteEvent = async (id) => {
    if (!confirm('Are you sure you want to delete this event?')) return

    try {
      console.log('🗑️ Deleting event:', `${API_BASE}/${id}`)
      const response = await fetch(`${API_BASE}/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        fetchEvents()
      } else {
        console.error('❌ Delete failed:', response.status)
      }
    } catch (error) {
      console.error('❌ Delete error:', error)
    }
  }

  const editEvent = (event) => {
    setFormData({
      title: event.title,
      image: null,
      description: event.description,
      date: event.date
    })
    setEditingId(event._id)
    setShowForm(true)
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Manage Events</h2>
        <button 
          onClick={() => {
            setFormData({ title: '', image: null, description: '', date: '' })
            setEditingId(null)
            setShowForm(true)
          }}
          className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-emerald-700 flex items-center gap-2 shadow-lg hover:shadow-xl transition-all"
        >
          <CalendarPlus size={20} />
          {editingId ? 'Edit Event' : 'Add New Event'}
        </button>
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900">
                {editingId ? 'Edit Event' : 'Add New Event'}
              </h3>
              <button 
                onClick={() => setShowForm(false)}
                className="p-2 hover:bg-gray-100 rounded-xl transition-all"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Event Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  placeholder="e.g. Annual Sports Day 2026"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Event Date *</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Event Image {editingId && '(optional for edit)'} *
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 file:mr-4 file:py-3 file:px-4 file:rounded-xl file:border-0 file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
                  required={!editingId}
                />
                {formData.image && (
                  <div className="mt-4 p-4 bg-emerald-50 border-2 border-dashed border-emerald-200 rounded-2xl">
                    <img 
                      src={URL.createObjectURL(formData.image)} 
                      alt="Preview"
                      className="w-28 h-28 object-cover rounded-xl mx-auto"
                    />
                    <p className="text-center text-sm text-emerald-700 mt-2 font-medium">
                      Image preview ready
                    </p>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Description</label>
                <textarea
                  rows="4"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-vertical outline-none"
                  placeholder="Event details, venue, schedule..."
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-emerald-600 text-white py-4 px-8 rounded-xl font-bold hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 text-lg"
                >
                  {loading ? (
                    <>
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Saving...
                    </>
                  ) : (
                    <>
                      <CalendarPlus size={20} />
                      {editingId ? 'Update Event' : 'Create Event'}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  disabled={loading}
                  className="flex-1 bg-gray-200 text-gray-800 py-4 px-8 rounded-xl hover:bg-gray-300 font-semibold shadow-lg hover:shadow-md transition-all text-lg"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Events Grid */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
        {events.length === 0 ? (
          <div className="text-center py-20">
            <CalendarPlus className="w-20 h-20 text-gray-400 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No events yet</h3>
            <p className="text-gray-600 text-lg">Create your first event above!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div key={event._id} className="group relative bg-gray-50 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 border">
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300/059669/ffffff?text=Event+Image'
                    }}
                  />
                  {/* Date Badge */}
                  <div className="absolute top-4 left-4 bg-emerald-600 text-white px-3 py-1.5 rounded-xl text-sm font-bold shadow-lg">
                    {new Date(event.date).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{event.title}</h3>
                  <p className="text-gray-600 text-sm line-clamp-3 mb-4">{event.description}</p>
                  
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 flex gap-2 p-3 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl transition-all duration-300">
                    <button 
                      onClick={() => editEvent(event)}
                      className="p-2 hover:bg-emerald-100 rounded-xl transition-all"
                      title="Edit Event"
                    >
                      <Edit3 size={18} className="text-emerald-600" />
                    </button>
                    <button 
                      onClick={() => deleteEvent(event._id)}
                      className="p-2 hover:bg-red-100 rounded-xl transition-all"
                      title="Delete Event"
                    >
                      <Trash2 size={18} className="text-red-600" />
                    </button>
                    <a 
                      href={event.image} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-2 hover:bg-gray-100 rounded-xl transition-all"
                      title="View Image"
                    >
                      <Eye size={18} className="text-gray-700" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
