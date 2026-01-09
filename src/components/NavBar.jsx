import { useUser, UserButton, SignedIn, SignedOut, SignInButton } from '@clerk/clerk-react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Admissions', path: '/admissions' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Events', path: '/events' },
  { name: 'Contact', path: '/contact' },
  { name: 'Admin', path: '/admin', adminOnly: true }
]

export default function NavBar() {
  const { user, isLoaded, isSignedIn } = useUser()
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  
  const isAdmin = user?.publicMetadata?.role === 'admin'
  const filteredNavItems = navItems.filter(item => 
    !item.adminOnly || (isSignedIn && isAdmin)
  )

  if (!isLoaded) return <div className="bg-white shadow-lg py-4 text-center">Loading...</div>

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-blue-600 hover:text-blue-700">
            GHPS Siddapura
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {filteredNavItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`py-2 px-3 rounded-lg transition-all ${
                  location.pathname === item.path
                    ? 'text-blue-600 bg-blue-50 border-b-2 border-blue-600 font-semibold'
                    : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                }`}
              >
                {item.name}
              </Link>
            ))}
            
            {/* Admin Badge - Only visible when logged in as admin */}
            {isAdmin && (
              <div className="flex items-center gap-3">
                <span className="bg-emerald-600 text-white px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                  👑 ADMIN
                </span>
              </div>
            )}

            {/* Auth Buttons */}
            <SignedIn>
              <UserButton afterSignOutUrl="/" />
            </SignedIn>
            
            <SignedOut>
              <SignInButton mode="modal" redirectUrl="/admin">
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-all font-semibold">
                  Admin Login
                </button>
              </SignInButton>
            </SignedOut>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-gray-200">
            <div className="flex flex-col space-y-2">
              {filteredNavItems.map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`py-3 px-4 rounded-lg transition-all ${
                    location.pathname === item.path
                      ? 'bg-blue-50 text-blue-600 border-2 border-blue-200'
                      : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              
              {/* Mobile Auth Buttons */}
              <SignedIn>
                <div className="pt-4 border-t border-gray-200">
                  <UserButton afterSignOutUrl="/" />
                </div>
              </SignedIn>
              
              <SignedOut>
                <div className="pt-4 border-t border-gray-200">
                  <SignInButton mode="modal" redirectUrl="/admin">
                    <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-all font-semibold">
                      Admin Login
                    </button>
                  </SignInButton>
                </div>
              </SignedOut>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
