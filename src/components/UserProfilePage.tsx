import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Trophy, Target, Users, Calendar } from 'lucide-react';
import Sidebar from './Sidebar';
import { useTheme } from '../contexts/ThemeContext';

interface UserProfilePageProps {
  currentUser: any;
}

export default function UserProfilePage({ currentUser }: UserProfilePageProps) {
  const navigate = useNavigate();
  const { id } = useParams();
  const { colors } = useTheme();

  const isOwnProfile = id === currentUser.id;

  const [profile] = useState({
    id: id || 'user456',
    name: isOwnProfile ? currentUser.name : 'Sarah Chen',
    avatar: isOwnProfile ? currentUser.avatar : '👩',
    points: isOwnProfile ? currentUser.points : 980,
    bio: 'Productivity enthusiast and software developer',
    joinedDate: 'January 2025',
    stats: {
      tasksCompleted: 145,
      kartyarMatches: 12,
      communitiesJoined: 3,
      currentStreak: 7,
    },
    recentActivity: [
      { id: 1, type: 'task', description: 'Completed "Project proposal"', points: 50, date: '2 hours ago' },
      { id: 2, type: 'match', description: 'Matched with Mike Williams', points: 0, date: '1 day ago' },
      { id: 3, type: 'achievement', description: 'Earned "7-day streak" badge', points: 100, date: '2 days ago' },
      { id: 4, type: 'task', description: 'Completed "Team meeting"', points: 25, date: '3 days ago' },
    ],
    badges: [
      { id: 1, name: 'Early Bird', icon: '🌅', description: 'Complete 10 morning tasks' },
      { id: 2, name: 'Team Player', icon: '🤝', description: 'Match with 5 different kartyars' },
      { id: 3, name: 'Streak Master', icon: '🔥', description: '7-day completion streak' },
      { id: 4, name: 'Community Leader', icon: '👑', description: 'Admin in a community' },
    ],
  });

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar currentUser={currentUser} kartyar={null} onSearchClick={() => navigate('/search')} />

      <div className="flex-1 overflow-auto">
        {/* Header with theme gradient */}
        <div className="p-6 md:p-8 text-white relative overflow-hidden" style={{
          background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryDark} 50%, ${colors.secondary} 100%)`
        }}>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32" />
          <div className="relative">
            <button
              onClick={() => navigate('/main')}
              className="flex items-center gap-2 text-white/90 hover:text-white mb-4 transition-all hover:translate-x-1"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="text-7xl bg-white/10 backdrop-blur-sm rounded-3xl p-6">{profile.avatar}</div>
              <div className="flex-1">
                <h1 className="text-white mb-2">{profile.name}</h1>
                <p className="text-white/90 mb-4">{profile.bio}</p>
                <div className="flex items-center gap-4 text-sm text-white/80">
                  <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl">
                    <Calendar className="w-4 h-4" />
                    Joined {profile.joinedDate}
                  </div>
                </div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-8 text-center shadow-2xl border border-white/20">
                <div className="text-5xl text-white mb-2 font-semibold">{profile.points}</div>
                <div className="text-white/90 text-sm">Total Points</div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto p-4 md:p-8">
          {/* Stats Grid with theme colors */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg border border-gray-100 text-center hover:scale-105 transition-all group">
              <div className="w-12 h-12 rounded-2xl mx-auto mb-3 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform" style={{
                backgroundColor: colors.primary
              }}>
                <Target className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl text-gray-900 mb-1 font-semibold">{profile.stats.tasksCompleted}</div>
              <div className="text-sm text-gray-600">Tasks Done</div>
            </div>
            <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg border border-gray-100 text-center hover:scale-105 transition-all group">
              <div className="w-12 h-12 rounded-2xl mx-auto mb-3 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform" style={{
                backgroundColor: colors.secondary
              }}>
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl text-gray-900 mb-1 font-semibold">{profile.stats.kartyarMatches}</div>
              <div className="text-sm text-gray-600">Kartyar Matches</div>
            </div>
            <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg border border-gray-100 text-center hover:scale-105 transition-all group">
              <div className="w-12 h-12 rounded-2xl mx-auto mb-3 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform" style={{
                backgroundColor: colors.accent
              }}>
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl text-gray-900 mb-1 font-semibold">{profile.stats.communitiesJoined}</div>
              <div className="text-sm text-gray-600">Communities</div>
            </div>
            <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg border border-gray-100 text-center hover:scale-105 transition-all group">
              <div className="w-12 h-12 rounded-2xl mx-auto mb-3 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform" style={{
                backgroundColor: colors.accent2
              }}>
                <div className="text-3xl">🔥</div>
              </div>
              <div className="text-2xl text-gray-900 mb-1 font-semibold">{profile.stats.currentStreak}</div>
              <div className="text-sm text-gray-600">Day Streak</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {/* Badges with theme colors */}
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{
                  backgroundColor: colors.accent2
                }}>
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-gray-900">Achievements</h2>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {profile.badges.map((badge) => (
                  <div
                    key={badge.id}
                    className="p-4 rounded-2xl border border-gray-100 text-center hover:scale-105 transition-all hover:shadow-lg group"
                    style={{
                      background: `linear-gradient(to br, ${colors.primary}08, ${colors.secondary}08)`
                    }}
                  >
                    <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">{badge.icon}</div>
                    <h3 className="text-gray-900 text-sm mb-1 font-medium">{badge.name}</h3>
                    <p className="text-xs text-gray-600">{badge.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity with theme colors */}
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{
                  backgroundColor: colors.secondary
                }}>
                  <Target className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-gray-900">Recent Activity</h2>
              </div>
              <div className="space-y-3">
                {profile.recentActivity.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-start gap-3 p-4 bg-gradient-to-r from-gray-50 to-white rounded-2xl hover:shadow-md transition-all border border-gray-100"
                  >
                    <div className="text-2xl">
                      {activity.type === 'task' && '✓'}
                      {activity.type === 'match' && '🤝'}
                      {activity.type === 'achievement' && '🏆'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-900 text-sm mb-1 font-medium">{activity.description}</p>
                      <p className="text-xs text-gray-600">{activity.date}</p>
                    </div>
                    {activity.points > 0 && (
                      <div className="px-3 py-1 rounded-xl font-semibold text-sm" style={{
                        color: colors.primary,
                        background: `${colors.primary}15`
                      }}>
                        +{activity.points}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Edit Profile Button (only for own profile) */}
          {isOwnProfile && (
            <div className="mt-8 text-center">
              <button className="text-white px-10 py-4 rounded-2xl shadow-xl transition-all hover:scale-105 hover:shadow-2xl font-medium" style={{
                background: `linear-gradient(to right, ${colors.primary}, ${colors.primaryDark})`
              }}>
                Edit Profile
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}