import { useAuth, UserButton, SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react'
import { Link, Route, Routes, useNavigate, useLocation } from 'react-router-dom'
import { LayoutDashboard, Image, Calendar, Users, Settings as SettingsIcon, LogOut } from 'lucide-react'
import { useState, useEffect } from 'react'

// Import separate admin pages
import DashboardContent from './admin/DashboardContent'
import GalleryManagement from './admin/GalleryManagement'
import EventsManagement from './admin/EventsManagement'
import UsersManagement from './admin/UsersManagement'
import Settings from './admin/Settings'

export default function AdminDashboard() {
  const { isSignedIn, signOut } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [activeTab, setActiveTab] = useState('dashboard')

  if (!isSignedIn) {
    return <RedirectToSignIn />
  }

  const handleLogout = async () => {
    await signOut()
    navigate('/')
  }

  const adminMenu = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
    { id: 'gallery', name: 'Manage Gallery', icon: Image, path: '/admin/gallery' },
    { id: 'events', name: 'Manage Events', icon: Calendar, path: '/admin/events' },
    { id: 'users', name: 'Users', icon: Users, path: '/admin/users' },
    { id: 'settings', name: 'Settings', icon: SettingsIcon, path: '/admin/settings' }
  ]

  // Sync activeTab with current route
  useEffect(() => {
    const currentPath = location.pathname
    const matchedMenu = adminMenu.find(item => currentPath === item.path || currentPath.startsWith(item.path + '/'))
    if (matchedMenu) {
      setActiveTab(matchedMenu.id)
    }
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 🔥 FIXED: Admin Sidebar - top padding + lower z-index */}
      <div className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white shadow-lg z-30 border-r border-gray-200 overflow-y-auto">
        {/* 🔥 FIXED: Admin Panel Title - Now VISIBLE */}
        <div className="p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Admin Panel
          </h1>
          <p className="text-sm text-gray-500 mt-1">School Management</p>
        </div>

        <nav className="mt-4 px-2 py-4">
          {adminMenu.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              className={`flex items-center px-6 py-4 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 border-r-4 rounded-lg mx-1 w-full block ${
                activeTab === item.id
                  ? 'bg-blue-50 text-blue-600 border-blue-600 font-semibold shadow-sm'
                  : 'border-transparent'
              }`}
            >
              <item.icon className="w-5 h-5 mr-3 flex-shrink-0" />
              <span className="truncate">{item.name}</span>
            </Link>
          ))}
        </nav>

        {/* 🔥 FIXED: Bottom section - Better spacing */}
        <div className="absolute bottom-4 left-4 right-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200 font-medium mb-3"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Logout
          </button>
          <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border">
            <UserButton afterSignOutUrl="/" />
          </div>
        </div>
      </div>

      {/* 🔥 FIXED: Main Content - Top padding for navbar */}
      <div className="ml-64 pt-20 p-8 min-h-screen"> {/* ← pt-20 = navbar height */}
        <Routes>
          <Route path="/" element={<DashboardContent />} />
          <Route path="/gallery" element={<GalleryManagement />} />
          <Route path="/events" element={<EventsManagement />} />
          <Route path="/users" element={<UsersManagement />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </div>
  )
}
