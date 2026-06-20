import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Users as UsersIcon, Award, Zap } from 'lucide-react';
import Sidebar from './Sidebar';
import { useTheme } from '../contexts/ThemeContext';

interface FriendsListPageProps {
  currentUser: any;
}

export default function FriendsListPage({ currentUser }: FriendsListPageProps) {
  const navigate = useNavigate();
  const { colors } = useTheme();
  
  const [friends] = useState([
    {
      id: 'user456',
      name: 'Sarah Chen',
      avatar: '👩',
      currentPoints: 980,
      matchCount: 12,
      totalPointsEarned: 1240,
      status: 'active'
    },
    {
      id: 'user789',
      name: 'Mike Williams',
      avatar: '👨',
      currentPoints: 1150,
      matchCount: 8,
      totalPointsEarned: 920,
      status: 'active'
    },
    {
      id: 'user101',
      name: 'Emma Davis',
      avatar: '👱‍♀️',
      currentPoints: 1320,
      matchCount: 15,
      totalPointsEarned: 1680,
      status: 'inactive'
    },
    {
      id: 'user202',
      name: 'James Wilson',
      avatar: '👦',
      currentPoints: 750,
      matchCount: 5,
      totalPointsEarned: 650,
      status: 'active'
    },
  ]);

  const [sortBy, setSortBy] = useState<'points' | 'matches'>('points');

  const sortedFriends = [...friends].sort((a, b) => {
    if (sortBy === 'points') {
      return b.currentPoints - a.currentPoints;
    }
    return b.matchCount - a.matchCount;
  });

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar currentUser={currentUser} kartyar={null} onSearchClick={() => navigate('/search')} />

      <div className="flex-1 overflow-auto p-4 md:p-8">
        <div className="max-w-5xl mx-auto">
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
              background: `linear-gradient(to right, ${colors.accent}, ${colors.accent2})`
            }} />
            <div className="relative">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg" style={{
                  backgroundColor: colors.accent
                }}>
                  <UsersIcon className="w-7 h-7 text-white" />
                </div>
                <h1 className="text-gray-900">Your Friends</h1>
              </div>
              <p className="text-gray-600">
                Track your connections and their progress
              </p>
            </div>
          </div>

          {/* Sort Options with modern design */}
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100 mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex gap-3">
                <button
                  onClick={() => setSortBy('points')}
                  className={`px-6 py-3 rounded-2xl transition-all font-medium ${
                    sortBy === 'points'
                      ? 'text-white shadow-lg scale-105'
                      : 'bg-gradient-to-br from-gray-50 to-gray-100 text-gray-700 hover:shadow-md hover:scale-102'
                  }`}
                  style={sortBy === 'points' ? {
                    background: `linear-gradient(to right, ${colors.accent}, ${colors.accent}dd)`
                  } : {}}
                >
                  <Award className="w-4 h-4 inline mr-2" />
                  Sort by Points
                </button>
                <button
                  onClick={() => setSortBy('matches')}
                  className={`px-6 py-3 rounded-2xl transition-all font-medium ${
                    sortBy === 'matches'
                      ? 'text-white shadow-lg scale-105'
                      : 'bg-gradient-to-br from-gray-50 to-gray-100 text-gray-700 hover:shadow-md hover:scale-102'
                  }`}
                  style={sortBy === 'matches' ? {
                    background: `linear-gradient(to right, ${colors.accent}, ${colors.accent}dd)`
                  } : {}}
                >
                  <Zap className="w-4 h-4 inline mr-2" />
                  Sort by Matches
                </button>
              </div>
              <div className="text-sm px-4 py-2 rounded-xl text-gray-700 border font-medium" style={{
                background: `linear-gradient(to right, ${colors.primary}10, transparent)`,
                borderColor: `${colors.primary}20`
              }}>
                {friends.length} total friends
              </div>
            </div>
          </div>

          {/* Friends Grid with modern cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {sortedFriends.map((friend) => (
              <div
                key={friend.id}
                className="group bg-white rounded-3xl p-6 shadow-lg border border-gray-100 hover:shadow-2xl transition-all cursor-pointer hover:scale-105"
                onClick={() => navigate(`/profile/${friend.id}`)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="text-5xl bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-3 group-hover:scale-110 transition-transform">
                      {friend.avatar}
                    </div>
                    <div>
                      <h3 className="text-gray-900 mb-2 font-medium">{friend.name}</h3>
                      <span className={`text-xs px-3 py-1.5 rounded-full font-medium ${
                        friend.status === 'active'
                          ? 'bg-gradient-to-r from-green-100 to-green-50 text-green-700 border border-green-200'
                          : 'bg-gradient-to-r from-gray-100 to-gray-50 text-gray-600 border border-gray-200'
                      }`}>
                        {friend.status}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-semibold" style={{ color: colors.accent }}>{friend.currentPoints}</div>
                    <div className="text-xs text-gray-500">points</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                  <div className="p-3 rounded-xl border" style={{
                    background: `linear-gradient(to br, ${colors.secondary}10, transparent)`,
                    borderColor: `${colors.secondary}20`
                  }}>
                    <p className="text-gray-600 text-xs mb-1">Times Matched</p>
                    <p className="text-gray-900 font-semibold text-xl">{friend.matchCount}x</p>
                  </div>
                  <div className="p-3 rounded-xl border" style={{
                    background: `linear-gradient(to br, ${colors.accent2}10, transparent)`,
                    borderColor: `${colors.accent2}20`
                  }}>
                    <p className="text-gray-600 text-xs mb-1">Total Earned</p>
                    <p className="text-gray-900 flex items-center gap-1 text-xl font-semibold">
                      {friend.totalPointsEarned}
                      <TrendingUp className="w-4 h-4" style={{ color: colors.accent2 }} />
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Stats Summary with modern gradient */}
          <div className="mt-8 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden" style={{
            background: `linear-gradient(135deg, ${colors.accent} 0%, ${colors.accent}dd 50%, ${colors.accent2} 100%)`
          }}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-6 h-6" />
                <h2 className="text-white">Your Network Stats</h2>
              </div>
              <div className="grid grid-cols-3 gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                  <p className="text-white/80 text-sm mb-2">Total Friends</p>
                  <p className="text-4xl font-bold">{friends.length}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                  <p className="text-white/80 text-sm mb-2">Active Friends</p>
                  <p className="text-4xl font-bold">{friends.filter(f => f.status === 'active').length}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                  <p className="text-white/80 text-sm mb-2">Total Matches</p>
                  <p className="text-4xl font-bold">{friends.reduce((sum, f) => sum + f.matchCount, 0)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}