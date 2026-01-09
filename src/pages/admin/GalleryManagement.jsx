import { useState, useEffect } from 'react'
import { ImagePlus, Trash2, Eye, Plus, X, Edit3 } from 'lucide-react'

const API_BASE = import.meta.env.VITE_API_URL 
  ? `${import.meta.env.VITE_API_URL}/api/gallery`
  : 'http://localhost:5000/api/gallery'  // ✅ FIXED PORT 5000

export default function GalleryManagement() {
  const [images, setImages] = useState([])
  const [formData, setFormData] = useState({
    title: '',
    image: null,
    description: ''
  })
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(false)

  // Fetch gallery items
  useEffect(() => {
    fetchGalleryItems()
  }, [])

  const fetchGalleryItems = async () => {
    try {
      console.log('🔄 Fetching from:', `${API_BASE}`)  // DEBUG
      const response = await fetch(API_BASE)
      console.log('📡 Response status:', response.status)  // DEBUG
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const data = await response.json()
      console.log('✅ Gallery data:', data)  // DEBUG
      setImages(data)
    } catch (error) {
      console.error('❌ Fetch error:', error)
    }
  }

  const handleFileChange = (e) => {
    setFormData({ ...formData, image: e.target.files[0] })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    const url = editingId 
      ? `${API_BASE}/${editingId}` 
      : API_BASE
    
    const method = editingId ? 'PUT' : 'POST'
    
    console.log('🚀 Submitting:', { url, method, formData })  // DEBUG

    const formDataToSend = new FormData()
    formDataToSend.append('title', formData.title)
    formDataToSend.append('description', formData.description)
    if (formData.image) {
      formDataToSend.append('image', formData.image)
    }

    try {
      const response = await fetch(url, {
        method,
        body: formDataToSend,
      })
      
      console.log('📥 Response:', response.status, response.ok)  // DEBUG
      
      if (!response.ok) {
        const errorText = await response.text()
        console.error('❌ Server error:', response.status, errorText)
        alert(`Server error: ${response.status} - ${errorText}`)
        return
      }
      
      const result = await response.json()
      console.log('✅ Saved:', result)  // DEBUG
      
      setFormData({ title: '', image: null, description: '' })
      setEditingId(null)
      setShowForm(false)
      fetchGalleryItems()
    } catch (error) {
      console.error('❌ Network error:', error)
      alert('Network error - check console for details')
    } finally {
      setLoading(false)
    }
  }

  const deleteImage = async (id) => {
    if (!confirm('Are you sure you want to delete this image?')) return

    try {
      console.log('🗑️ Deleting:', `${API_BASE}/${id}`)
      const response = await fetch(`${API_BASE}/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        fetchGalleryItems()
      } else {
        console.error('❌ Delete failed:', response.status)
      }
    } catch (error) {
      console.error('❌ Delete error:', error)
    }
  }

  const editImage = (image) => {
    setFormData({
      title: image.title,
      image: null,
      description: image.description
    })
    setEditingId(image._id)
    setShowForm(true)
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Manage Gallery</h2>
        <button 
          onClick={() => {
            setFormData({ title: '', image: null, description: '' })
            setEditingId(null)
            setShowForm(true)
          }}
          className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 flex items-center gap-2 shadow-lg hover:shadow-xl transition-all"
        >
          <ImagePlus size={20} />
          Add New Image
        </button>
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900">
                {editingId ? 'Edit Gallery Item' : 'Add Gallery Item'}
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
                <label className="block text-sm font-semibold mb-2">Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Image {editingId && '(optional for edit)'}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
                {formData.image && (
                  <div className="mt-3 p-3 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
                    <img 
                      src={URL.createObjectURL(formData.image)} 
                      alt="Preview"
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Description</label>
                <textarea
                  rows="4"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-vertical outline-none"
                  placeholder="Brief description of the image..."
                />
              </div>

              <div className="flex gap-4 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 text-white py-4 px-6 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Saving...
                    </>
                  ) : (
                    <>
                      <ImagePlus size={20} />
                      {editingId ? 'Update Image' : 'Add Image'}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  disabled={loading}
                  className="flex-1 bg-gray-200 text-gray-800 py-4 px-6 rounded-xl hover:bg-gray-300 font-medium shadow-lg hover:shadow-md transition-all disabled:opacity-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Gallery Grid */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
        {images.length === 0 ? (
          <div className="text-center py-16">
            <ImagePlus className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">No images yet</h3>
            <p className="text-gray-600">Add your first gallery image above!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {images.map((image) => (
              <div key={image._id} className="group relative bg-gray-50 rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
                <img 
                  src={image.image} 
                  alt={image.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/300x200?text=No+Image' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 opacity-0 group-hover:opacity-100 p-4 flex flex-col justify-end transition-all">
                  <h3 className="text-white font-semibold text-lg mb-1 line-clamp-1">{image.title}</h3>
                  <p className="text-white/90 text-sm line-clamp-2">{image.description}</p>
                </div>
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 flex gap-2 p-2 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg">
                  <button 
                    onClick={() => editImage(image)}
                    className="p-2 hover:bg-blue-100 rounded-lg transition-all"
                    title="Edit"
                  >
                    <Edit3 size={16} className="text-blue-600" />
                  </button>
                  <button 
                    onClick={() => deleteImage(image._id)}
                    className="p-2 hover:bg-red-100 rounded-lg transition-all"
                    title="Delete"
                  >
                    <Trash2 size={16} className="text-red-600" />
                  </button>
                  <a 
                    href={image.image} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 hover:bg-gray-100 rounded-lg transition-all"
                    title="View Full Size"
                  >
                    <Eye size={16} className="text-gray-700" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
