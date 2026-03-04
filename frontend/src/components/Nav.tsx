import { NavLink } from 'react-router-dom';
import { Home, Upload, MessageCircle } from 'lucide-react';

export default function Nav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-gray-200/50 z-50 shadow-lg">
      <div className="max-w-screen-xl mx-auto px-6 safe-area-inset-bottom">
        <div className="flex justify-center items-center h-16 gap-8">

          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 px-6 py-2 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'text-blue-600 scale-105'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Home className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
                <span className={`text-xs font-medium ${isActive ? 'font-semibold' : ''}`}>
                  Home
                </span>
              </>
            )}
          </NavLink>

          <NavLink
            to="/upload"
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 px-6 py-2 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'text-blue-600 scale-105'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Upload className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
                <span className={`text-xs font-medium ${isActive ? 'font-semibold' : ''}`}>
                  Upload
                </span>
              </>
            )}
          </NavLink>

          <NavLink
            to="/chat"
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 px-6 py-2 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'text-blue-600 scale-105'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <MessageCircle className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
                <span className={`text-xs font-medium ${isActive ? 'font-semibold' : ''}`}>
                  Chat
                </span>
              </>
            )}
          </NavLink>

        </div>
      </div>
    </nav>
  );
}
