import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, UserPlus, ArrowLeft, Sparkles, Users as UsersIcon, Zap } from 'lucide-react';
import Sidebar from './Sidebar';
import { useTheme } from '../contexts/ThemeContext';

interface SearchPageProps {
  currentUser: any;
  setKartyar: (kartyar: any) => void;
}

export default function SearchPage({ currentUser, setKartyar }: SearchPageProps) {
  const navigate = useNavigate();
  const { colors } = useTheme();
  const [searchMode, setSearchMode] = useState<'auto' | 'manual'>('auto');
  const [friendId, setFriendId] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [matchedUsers, setMatchedUsers] = useState<any[]>([]);

  const mockUsers = [
    { id: 'user456', name: 'Sarah Chen', points: 980, avatar: '👩', similarity: 85 },
    { id: 'user789', name: 'Mike Williams', points: 1150, avatar: '👨', similarity: 78 },
    { id: 'user101', name: 'Emma Davis', points: 1320, avatar: '👱‍♀️', similarity: 92 },
  ];

  const handleAutoSearch = () => {
    setIsSearching(true);
    setTimeout(() => {
      setMatchedUsers(mockUsers);
      setIsSearching(false);
    }, 2000);
  };

  const handleManualSearch = () => {
    if (friendId.trim()) {
      setIsSearching(true);
      setTimeout(() => {
        const found = mockUsers.find(u => u.id === friendId);
        setMatchedUsers(found ? [found] : []);
        setIsSearching(false);
      }, 1000);
    }
  };

  const handleMatch = (user: any) => {
    setKartyar(user);
    navigate('/main');
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar currentUser={currentUser} kartyar={null} onSearchClick={() => {}} />

      <div className="flex-1 overflow-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate('/main')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 hover:translate-x-1 transition-transform"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Main Menu
          </button>

          {/* Header with modern design */}
          <div className="mb-8 relative">
            <div className="absolute inset-0 rounded-3xl blur-3xl opacity-20" style={{
              background: `linear-gradient(to right, ${colors.primary}, ${colors.secondary})`
            }} />
            <div className="relative">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg" style={{
                  backgroundColor: colors.primary
                }}>
                  <UsersIcon className="w-7 h-7 text-white" />
                </div>
                <h1 className="text-gray-900">Find Your Kartyar</h1>
              </div>
              <p className="text-gray-600">
                Connect with someone who shares your goals and schedule
              </p>
            </div>
          </div>

          {/* Search Mode Toggle with modern design */}
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-gray-100 mb-6">
            <div className="grid grid-cols-2 gap-4 mb-8">
              <button
                onClick={() => setSearchMode('auto')}
                className={`relative p-6 rounded-2xl transition-all overflow-hidden group ${
                  searchMode === 'auto'
                    ? 'text-white shadow-xl scale-105'
                    : 'bg-gradient-to-br from-gray-50 to-gray-100 text-gray-700 hover:shadow-lg hover:scale-102'
                }`}
                style={searchMode === 'auto' ? {
                  background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryDark} 100%)`
                } : {}}
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform" />
                <div className="relative">
                  <Sparkles className={`w-8 h-8 mb-3 mx-auto ${searchMode === 'auto' ? 'text-white' : ''}`} style={searchMode !== 'auto' ? { color: colors.primary } : {}} />
                  <p className="text-center font-medium">Auto Match</p>
                </div>
              </button>
              <button
                onClick={() => setSearchMode('manual')}
                className={`relative p-6 rounded-2xl transition-all overflow-hidden group ${
                  searchMode === 'manual'
                    ? 'text-white shadow-xl scale-105'
                    : 'bg-gradient-to-br from-gray-50 to-gray-100 text-gray-700 hover:shadow-lg hover:scale-102'
                }`}
                style={searchMode === 'manual' ? {
                  background: `linear-gradient(135deg, ${colors.secondary} 0%, ${colors.secondary}dd 100%)`
                } : {}}
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform" />
                <div className="relative">
                  <UserPlus className={`w-8 h-8 mb-3 mx-auto ${searchMode === 'manual' ? 'text-white' : ''}`} style={searchMode !== 'manual' ? { color: colors.secondary } : {}} />
                  <p className="text-center font-medium">Add Friend</p>
                </div>
              </button>
            </div>

            {searchMode === 'auto' ? (
              <div className="space-y-4">
                <div className="rounded-2xl p-6 border" style={{
                  background: `linear-gradient(to right, ${colors.primary}05, ${colors.secondary}05)`,
                  borderColor: `${colors.primary}20`
                }}>
                  <div className="flex items-start gap-3">
                    <Zap className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: colors.primary }} />
                    <p className="text-gray-600">
                      We'll match you with users who have similar tasks and schedules
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleAutoSearch}
                  disabled={isSearching}
                  className="w-full text-white py-4 rounded-2xl hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105"
                  style={{
                    background: `linear-gradient(to right, ${colors.primary}, ${colors.primaryDark})`
                  }}
                >
                  {isSearching ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Searching...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2 font-medium">
                      <Sparkles className="w-5 h-5" />
                      Find Matches
                    </span>
                  )}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-2xl p-6 border" style={{
                  background: `linear-gradient(to right, ${colors.secondary}05, ${colors.accent}05)`,
                  borderColor: `${colors.secondary}20`
                }}>
                  <div className="flex items-start gap-3">
                    <UserPlus className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: colors.secondary }} />
                    <p className="text-gray-600">
                      Enter your friend's User ID to connect directly
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={friendId}
                    onChange={(e) => setFriendId(e.target.value)}
                    placeholder="Enter User ID (e.g., user456)"
                    className="flex-1 px-5 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:border-transparent shadow-sm"
                    style={{ '--tw-ring-color': colors.secondary } as any}
                  />
                  <button
                    onClick={handleManualSearch}
                    disabled={isSearching || !friendId.trim()}
                    className="text-white px-8 py-4 rounded-2xl hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105"
                    style={{
                      background: `linear-gradient(to br, ${colors.secondary}, ${colors.secondary}dd)`
                    }}
                  >
                    <Search className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Search Results with modern cards */}
          {matchedUsers.length > 0 && (
            <div className="space-y-4 animate-in slide-in-from-bottom duration-500">
              <h2 className="text-gray-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5" style={{ color: colors.primary }} />
                {searchMode === 'auto' ? 'Matched Users' : 'Search Results'}
              </h2>
              {matchedUsers.map((user) => (
                <div
                  key={user.id}
                  className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all hover:scale-102 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-5xl bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-4 group-hover:scale-110 transition-transform">
                        {user.avatar}
                      </div>
                      <div>
                        <h3 className="text-gray-900 mb-2 font-medium">{user.name}</h3>
                        <div className="flex gap-4 text-sm">
                          <span className="px-3 py-1 rounded-lg text-gray-700 border" style={{
                            background: `linear-gradient(to right, ${colors.accent}10, transparent)`,
                            borderColor: `${colors.accent}20`
                          }}>
                            {user.points} points
                          </span>
                          {searchMode === 'auto' && (
                            <span className="px-3 py-1 rounded-lg border font-medium" style={{
                              background: `linear-gradient(to right, ${colors.primary}10, transparent)`,
                              color: colors.primary,
                              borderColor: `${colors.primary}20`
                            }}>
                              {user.similarity}% match
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleMatch(user)}
                      className="text-white px-8 py-3 rounded-2xl hover:shadow-xl transition-all hover:scale-105 font-medium"
                      style={{
                        background: `linear-gradient(to right, ${colors.primary}, ${colors.primaryDark})`
                      }}
                    >
                      Match
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {isSearching && (
            <div className="text-center py-16">
              <div className="w-16 h-16 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-6" style={{
                borderColor: colors.primary,
                borderTopColor: 'transparent'
              }}></div>
              <p className="text-gray-600">Searching for matches...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}