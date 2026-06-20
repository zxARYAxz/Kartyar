import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, User, Search, MessageCircle, Users, Building2, X, Home, Sparkles, Settings } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface SidebarProps {
  currentUser: any;
  kartyar: any;
  onSearchClick: () => void;
}

export default function Sidebar({ currentUser, kartyar, onSearchClick }: SidebarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { colors } = useTheme();

  const menuItems = [
    { icon: Home, label: 'Home', path: '/main', color: colors.primary },
    { icon: MessageCircle, label: 'Chat with Kartyar', path: '/chat', disabled: !kartyar, color: colors.secondary },
    { icon: Users, label: 'Friends List', path: '/friends', color: colors.accent },
    { icon: Building2, label: 'Communities', path: '/community', color: colors.accent2 },
    { icon: Settings, label: 'Settings', path: '/settings', color: '#6B7280' },
  ];

  const isActivePath = (path: string) => location.pathname === path;

  return (
    <>
      {/* Modern Sidebar */}
      <div className="w-20 flex flex-col items-center py-6 space-y-4 shadow-2xl relative" style={{
        background: `linear-gradient(to bottom, ${colors.primary}, ${colors.primary}, ${colors.primaryDark})`
      }}>
        {/* Decorative gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
        
        {/* Hamburger Menu with modern design */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center hover:bg-white/20 transition-all hover:scale-105 relative group z-10"
        >
          <Menu className="w-6 h-6 text-white" />
          <div className="absolute inset-0 rounded-2xl bg-white/0 group-hover:bg-white/5 transition-colors" />
        </button>

        {/* Points Badge - moved here */}
        <div className="w-14 bg-white/10 backdrop-blur-sm rounded-2xl py-3 px-2 flex flex-col items-center gap-1 shadow-lg relative group">
          <Sparkles className="w-5 h-5 text-white" />
          <span className="text-white text-sm">{currentUser.points}</span>
          <div className="absolute -right-16 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Your Points
          </div>
        </div>

        {/* User Profile with modern styling */}
        <button
          onClick={() => navigate(`/profile/${currentUser.id}`)}
          className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all hover:scale-105 relative group ${
            isActivePath(`/profile/${currentUser.id}`) 
              ? 'bg-white/20 backdrop-blur-sm shadow-lg' 
              : 'bg-white/10 backdrop-blur-sm hover:bg-white/20'
          }`}
        >
          <User className="w-6 h-6 text-white" />
          {isActivePath(`/profile/${currentUser.id}`) && (
            <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-l-full" />
          )}
        </button>

        {/* Kartyar Profile / Search with modern styling */}
        <button
          onClick={kartyar ? () => navigate(`/profile/${kartyar.id}`) : onSearchClick}
          className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center hover:bg-white/20 transition-all hover:scale-105 relative group"
        >
          {kartyar ? (
            <div className="text-white text-2xl relative">
              {kartyar.avatar}
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2" style={{
                borderColor: colors.primary
              }} />
            </div>
          ) : (
            <Search className="w-6 h-6 text-white" />
          )}
        </button>

        {/* Quick Action Indicators */}
        <div className="flex-1" />
        
        {/* Settings Button */}
        <button
          onClick={() => navigate('/settings')}
          className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all hover:scale-105 relative group ${
            isActivePath('/settings')
              ? 'bg-white/20 backdrop-blur-sm shadow-lg'
              : 'bg-white/10 backdrop-blur-sm hover:bg-white/20'
          }`}
        >
          <Settings className="w-6 h-6 text-white" />
          {isActivePath('/settings') && (
            <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-l-full" />
          )}
        </button>
        
        {/* Status indicator */}
        <div className="w-14 h-14 rounded-2xl bg-white/5 backdrop-blur-sm flex items-center justify-center">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50" />
        </div>
      </div>

      {/* Mobile Points Bar - Modern Design - HIDDEN */}
      {/* Removed to prevent blocking menu button on mobile */}

      {/* Modern Hamburger Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 animate-in fade-in duration-200" onClick={() => setIsMenuOpen(false)}>
          <div
            className="absolute left-20 top-0 bottom-0 w-80 bg-white shadow-2xl animate-in slide-in-from-left duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Menu Header */}
            <div className="p-6 text-white" style={{
              background: `linear-gradient(to right, ${colors.primary}, ${colors.secondary})`
            }}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-white mb-1">Navigation</h2>
                  <p className="text-white/80 text-sm">Explore Kartyar</p>
                </div>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="text-white/90 hover:text-white bg-white/10 backdrop-blur-sm p-2 rounded-xl hover:bg-white/20 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              {/* User info in menu */}
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-2xl p-3">
                <div className="text-3xl">{currentUser.avatar}</div>
                <div>
                  <p className="text-white">{currentUser.name}</p>
                  <p className="text-white/70 text-sm">{currentUser.points} points</p>
                </div>
              </div>
            </div>

            {/* Menu Items with modern design */}
            <div className="p-4 space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    if (!item.disabled) {
                      navigate(item.path);
                      setIsMenuOpen(false);
                    }
                  }}
                  disabled={item.disabled}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all group ${
                    item.disabled
                      ? 'text-gray-400 cursor-not-allowed bg-gray-50'
                      : isActivePath(item.path)
                      ? 'text-gray-900 shadow-sm border-l-4'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                  style={!item.disabled && !isActivePath(item.path) ? {} : isActivePath(item.path) ? { 
                    borderColor: item.color,
                    background: `linear-gradient(to right, ${item.color}10, transparent)`
                  } : {}}
                >
                  <div 
                    className={`p-2 rounded-xl transition-all ${
                      item.disabled ? 'bg-gray-200' : 'group-hover:scale-110'
                    }`}
                    style={{ backgroundColor: item.disabled ? undefined : `${item.color}15` }}
                  >
                    <item.icon className="w-5 h-5" style={{ color: item.disabled ? undefined : item.color }} />
                  </div>
                  <span className="flex-1 text-left">{item.label}</span>
                  {isActivePath(item.path) && (
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  )}
                </button>
              ))}
            </div>

            {/* Menu Footer */}
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100 bg-gray-50">
              <div className="text-center text-gray-500 text-xs">
                Kartyar v1.0 • {currentUser.name}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}