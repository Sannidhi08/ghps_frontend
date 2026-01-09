import { useState, useEffect } from 'react'
import { Search, Filter, Image as ImageIcon } from 'lucide-react'

// 🔥 VERCEL + LOCAL READY
const API_BASE = import.meta.env.VITE_API_URL 
  ? `${import.meta.env.VITE_API_URL}/api/gallery`
  : 'http://localhost:5000/api/gallery'

export default function Gallery() {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredImages, setFilteredImages] = useState([])

  // Fetch gallery items from YOUR backend
  useEffect(() => {
    fetchGalleryItems()
  }, [])

  const fetchGalleryItems = async () => {
    try {
      console.log('🔄 Fetching gallery from:', API_BASE)
      const response = await fetch(API_BASE)  // ✅ Uses env-aware URL
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const data = await response.json()
      console.log('✅ Gallery data:', data)
      setImages(data)
      setFilteredImages(data)
    } catch (error) {
      console.error('❌ Error fetching gallery:', error)
    } finally {
      setLoading(false)
    }
  }

  // Filter images by title/description
  useEffect(() => {
    const filtered = images.filter(image =>
      image.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      image.description?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredImages(filtered)
  }, [searchTerm, images])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mb-8"></div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Loading Gallery</h2>
          <p className="text-gray-600">Fetching beautiful moments from our Cloudinary storage...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-6">
            Our Gallery
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Relive precious moments from GHPS Siddapura's events, celebrations, and achievements
          </p>
        </div>

        {/* Search & Filter */}
        <div className="mb-16 max-w-2xl mx-auto">
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-1 shadow-2xl border border-white/50">
            <div className="flex items-center gap-3 p-1">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by title or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-transparent border-none focus:ring-2 focus:ring-blue-500 rounded-2xl text-lg placeholder-gray-500"
                />
              </div>
              <div className="p-2 text-gray-500 hover:text-gray-700 cursor-pointer transition-colors">
                <Filter className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="space-y-8">
          {filteredImages.length === 0 ? (
            <div className="text-center py-32">
              <div className="w-32 h-32 bg-gradient-to-br from-gray-200 to-gray-300 rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-2xl">
                <ImageIcon className="w-16 h-16 text-gray-500" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">No Images Found</h3>
              <p className="text-xl text-gray-600 max-w-md mx-auto">
                {searchTerm ? `No images match "${searchTerm}"` : 'Gallery is being updated. Check back soon!'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
              {filteredImages.map((image) => (
                <div
                  key={image._id}
                  className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02] cursor-pointer"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden h-80">
                    <img
                      src={image.image} // ← YOUR CLOUDINARY URL
                      alt={image.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                      <h3 className="text-white font-bold text-xl mb-3 line-clamp-2 drop-shadow-lg">
                        {image.title}
                      </h3>
                      <p className="text-white/90 text-lg line-clamp-2 drop-shadow-md leading-relaxed">
                        {image.description}
                      </p>
                    </div>

                    {/* View Icon */}
                    <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="w-14 h-14 bg-white/90 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-2xl hover:bg-white hover:scale-110 transition-all duration-200">
                        <svg className="w-7 h-7 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Info Bar */}
                  <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50">
                    <h4 className="font-bold text-lg text-gray-900 line-clamp-1 mb-1">
                      {image.title}
                    </h4>
                    <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
                      {image.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Stats */}
        {!loading && (
          <div className="mt-20 text-center">
            <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-8 border border-white/50 max-w-2xl mx-auto">
              <p className="text-2xl font-bold text-gray-900 mb-2">
                {filteredImages.length} Memories Captured
              </p>
              <p className="text-lg text-gray-600">
                {searchTerm ? `Showing results for "${searchTerm}"` : 'All images from our Cloudinary gallery'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
