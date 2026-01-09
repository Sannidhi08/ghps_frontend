import { SignedIn, SignedOut, RedirectToSignIn, useUser } from '@clerk/clerk-react'
import { Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Admissions from './pages/Admissions'
import Gallery from './pages/Gallery'
import Events from './pages/Events'
import Contact from './pages/Contact'
import AdminDashboard from './pages/AdminDashboard'

// 🔒 AFTER LOGIN ADMIN CHECK + REDIRECT
const AdminAuthGate = ({ children }) => {
  const { user, isLoaded } = useUser()
  
  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-emerald-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-lg font-semibold text-gray-700">Checking admin access...</p>
      </div>
    )
  }
  
  const isAdmin = user?.publicMetadata?.role === 'admin'
  if (isAdmin) {
    return children
  }
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 via-red-50 to-orange-50 py-12 px-4">
      <div className="max-w-lg w-full mx-auto bg-white rounded-3xl shadow-2xl border-4 border-red-200 p-12 text-center animate-in fade-in-50 duration-500">
        <button onClick={() => window.location.href = '/'} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 text-2xl">×</button>
        
        <div className="w-28 h-28 bg-gradient-to-br from-red-500 to-orange-500 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl">
          <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-2.268-.833-3.038 0L3.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
        
        <h1 className="text-4xl font-black text-gray-900 mb-6">🔒 Admin Access Required</h1>
        <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-md mx-auto">
          Only authorized administrators can access the admin dashboard.
        </p>
        
        {user && (
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 border-2 border-gray-200 rounded-2xl p-6 mb-8 mx-auto max-w-md">
            <p className="text-lg font-semibold text-gray-800 mb-3">Currently logged in as:</p>
            <div className="bg-white border-2 border-blue-200 rounded-xl p-4 font-mono text-xl font-bold text-blue-900 text-center">
              {user.emailAddresses[0]?.emailAddress}
            </div>
            <p className="text-sm text-red-600 mt-3 font-semibold text-center">❌ No admin privileges</p>
          </div>
        )}
        
        <div className="space-y-4 max-w-sm mx-auto">
          <button onClick={() => window.location.href = '/'} className="w-full bg-emerald-600 text-white py-4 px-8 rounded-2xl font-bold text-xl shadow-xl hover:shadow-2xl hover:bg-emerald-700 transition-all flex items-center justify-center gap-3">
            🏠 Go to Home Page
          </button>
          <button onClick={() => window.location.reload()} className="w-full border-3 border-gray-300 text-gray-700 bg-white py-4 px-8 rounded-2xl font-bold text-xl hover:bg-gray-50 transition-all">
            🔄 Try Different Account
          </button>
        </div>
        
        <p className="text-sm text-gray-500 mt-8 max-w-md mx-auto">Need admin access? Contact school administration.</p>
      </div>
    </div>
  )
}

// 🔥 APP LAYOUT - Navbar ALWAYS (Public + Admin)
const AppLayout = () => {
  const location = useLocation()
  const isAdminPage = location.pathname.startsWith('/admin')
  
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50">
      <NavBar />
      
      {/* Content Area */}
      <main className="flex-1">
        <Outlet />
      </main>
      
      {/* Footer ONLY for Public Pages */}
      {!isAdminPage && <Footer />}
    </div>
  )
}

function App() {
  return (
    <Routes>
      {/* ✅ PUBLIC PAGES - Navbar + Content + Footer */}
      <Route element={<AppLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="admissions" element={<Admissions />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="events" element={<Events />} />
        <Route path="contact" element={<Contact />} />
        
        {/* 🔒 ADMIN PAGES - Navbar + AdminDashboard (NO Footer) */}
        <Route path="admin/*" element={
          <AdminAuthGate>
            <AdminDashboard />
          </AdminAuthGate>
        } />
      </Route>

      {/* Sign In */}
      <Route path="/sign-in/*" element={<RedirectToSignIn />} />

      {/* Catch All */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
