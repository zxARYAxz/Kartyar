import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Users, Crown, Plus, Trophy, Target } from 'lucide-react';
import Sidebar from './Sidebar';
import { useTheme } from '../contexts/ThemeContext';

interface CommunityProfilePageProps {
  currentUser: any;
}

export default function CommunityProfilePage({ currentUser }: CommunityProfilePageProps) {
  const navigate = useNavigate();
  const { id } = useParams();
  const { colors } = useTheme();

  const [community] = useState({
    id: 'comm1',
    title: 'Tech Innovators',
    description: 'A community for developers and tech enthusiasts',
    members: 24,
    userRole: 'admin',
    color: '#048A81'
  });

  const [members] = useState([
    { id: 'user1', name: 'Sarah Chen', avatar: '👩', points: 2340, role: 'admin' },
    { id: 'user2', name: 'Mike Williams', avatar: '👨', points: 2150, role: 'member' },
    { id: 'user3', name: 'Emma Davis', avatar: '👱‍♀️', points: 1980, role: 'member' },
    { id: 'user4', name: 'James Wilson', avatar: '👦', points: 1750, role: 'member' },
    { id: 'user5', name: 'Lisa Brown', avatar: '👧', points: 1620, role: 'member' },
  ]);

  const [milestones] = useState([
    { id: 1, title: 'Early Adopter', pointsRequired: 500, reward: '🏆 Gold Badge', active: true },
    { id: 2, title: 'Consistent Contributor', pointsRequired: 1000, reward: '🎯 Special Role', active: true },
    { id: 3, title: 'Community Champion', pointsRequired: 2000, reward: '👑 Premium Features', active: true },
  ]);

  const [communityTasks] = useState([
    { id: 1, title: 'Complete code review', assignedTo: 'All members', priority: 'high', points: 50 },
    { id: 2, title: 'Attend weekly standup', assignedTo: 'All members', priority: 'medium', points: 25 },
    { id: 3, title: 'Submit monthly report', assignedTo: 'Team leads', priority: 'high', points: 75 },
  ]);

  const [showAddTask, setShowAddTask] = useState(false);
  const [showAddMilestone, setShowAddMilestone] = useState(false);

  const isAdmin = community.userRole === 'admin';

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar currentUser={currentUser} kartyar={null} onSearchClick={() => navigate('/search')} />

      <div className="flex-1 overflow-auto">
        {/* Header Banner with theme */}
        <div
          className="h-48 md:h-64 p-6 md:p-8 text-white relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryDark} 50%, ${colors.secondary} 100%)`
          }}
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32" />
          <div className="relative">
            <button
              onClick={() => navigate('/community')}
              className="flex items-center gap-2 text-white/90 hover:text-white mb-4 transition-all hover:translate-x-1"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Communities
            </button>
            <div className="max-w-5xl mx-auto">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-white mb-2">{community.title}</h1>
                  <div className="flex items-center gap-4 text-white/90">
                    <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl">
                      <Users className="w-5 h-5" />
                      {community.members} members
                    </div>
                    {isAdmin && (
                      <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/20">
                        <Crown className="w-4 h-4" />
                        Admin
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto p-4 md:p-8 -mt-16 md:-mt-24 relative z-20">
          {/* Stats Cards with theme colors */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8">
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100 hover:scale-105 transition-all group">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform" style={{
                  backgroundColor: colors.primary
                }}>
                  <Users className="w-6 h-6 text-white" />
                </div>
                <span className="text-gray-600 text-sm">Total Members</span>
              </div>
              <p className="text-4xl text-gray-900 font-semibold">{community.members}</p>
            </div>
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100 hover:scale-105 transition-all group">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform" style={{
                  backgroundColor: colors.secondary
                }}>
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <span className="text-gray-600 text-sm">Active Milestones</span>
              </div>
              <p className="text-4xl text-gray-900 font-semibold">{milestones.length}</p>
            </div>
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100 hover:scale-105 transition-all group">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform" style={{
                  backgroundColor: colors.accent
                }}>
                  <Target className="w-6 h-6 text-white" />
                </div>
                <span className="text-gray-600 text-sm">Community Tasks</span>
              </div>
              <p className="text-4xl text-gray-900 font-semibold">{communityTasks.length}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {/* Top Members with theme */}
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{
                  backgroundColor: colors.accent2
                }}>
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-gray-900">Top Members</h2>
              </div>
              <div className="space-y-3">
                {members.map((member, index) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between p-4 rounded-2xl hover:shadow-md transition-all border border-gray-100"
                    style={{
                      background: `linear-gradient(to right, ${colors.primary}05, transparent)`
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-semibold" style={{
                        backgroundColor: `${colors.primary}20`,
                        color: colors.primary
                      }}>
                        {index + 1}
                      </div>
                      <div className="text-3xl">{member.avatar}</div>
                      <div>
                        <p className="text-gray-900 font-medium">{member.name}</p>
                        {member.role === 'admin' && (
                          <p className="text-xs px-2 py-0.5 rounded-full inline-block font-medium" style={{
                            backgroundColor: `${colors.primary}15`,
                            color: colors.primary
                          }}>
                            Admin
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="px-3 py-1 rounded-xl font-semibold" style={{
                      backgroundColor: `${colors.accent2}15`,
                      color: colors.accent2
                    }}>
                      {member.points} pts
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Milestones with theme */}
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{
                    backgroundColor: colors.secondary
                  }}>
                    <Trophy className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-gray-900">Milestones</h2>
                </div>
                {isAdmin && (
                  <button
                    onClick={() => setShowAddMilestone(true)}
                    className="p-2 rounded-xl hover:scale-110 transition-all"
                    style={{
                      backgroundColor: `${colors.secondary}15`,
                      color: colors.secondary
                    }}
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                )}
              </div>
              <div className="space-y-3">
                {milestones.map((milestone) => (
                  <div
                    key={milestone.id}
                    className="p-4 rounded-2xl border border-gray-100 hover:scale-105 transition-all hover:shadow-lg"
                    style={{
                      background: `linear-gradient(to br, ${colors.secondary}08, ${colors.accent}08)`
                    }}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-gray-900 font-medium">{milestone.title}</h3>
                      <Trophy className="w-5 h-5" style={{ color: colors.secondary }} />
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{milestone.reward}</p>
                    <div className="text-sm px-3 py-1 rounded-xl inline-block font-medium" style={{
                      backgroundColor: `${colors.primary}15`,
                      color: colors.primary
                    }}>
                      {milestone.pointsRequired} points required
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Community Tasks with theme */}
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100 mt-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{
                  backgroundColor: colors.accent
                }}>
                  <Target className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-gray-900">Community Tasks</h2>
              </div>
              {isAdmin && (
                <button
                  onClick={() => setShowAddTask(true)}
                  className="text-white px-6 py-3 rounded-2xl transition-all hover:scale-105 hover:shadow-xl flex items-center gap-2 font-medium"
                  style={{
                    background: `linear-gradient(to right, ${colors.primary}, ${colors.primaryDark})`
                  }}
                >
                  <Plus className="w-5 h-5" />
                  Add Task
                </button>
              )}
            </div>
            <div className="space-y-3">
              {communityTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex flex-col md:flex-row md:items-center justify-between p-5 bg-gradient-to-r from-gray-50 to-white rounded-2xl gap-3 hover:shadow-md transition-all border border-gray-100"
                >
                  <div className="flex-1">
                    <h3 className="text-gray-900 mb-2 font-medium">{task.title}</h3>
                    <p className="text-sm text-gray-600">Assigned to: {task.assignedTo}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-4 py-2 rounded-xl text-sm font-medium ${
                      task.priority === 'high'
                        ? ''
                        : ''
                    }`} style={task.priority === 'high' ? {
                      backgroundColor: `${colors.accent2}15`,
                      color: colors.accent2
                    } : {
                      backgroundColor: `${colors.secondary}15`,
                      color: colors.secondary
                    }}>
                      {task.priority}
                    </span>
                    <span className="px-4 py-2 rounded-xl font-semibold" style={{
                      backgroundColor: `${colors.primary}15`,
                      color: colors.primary
                    }}>
                      {task.points} pts
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add Task Modal with theme */}
      {showAddTask && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowAddTask(false)}
        >
          <div
            className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-gray-900 mb-6">Add Community Task</h2>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Task title"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:border-transparent"
                style={{ '--tw-ring-color': colors.primary } as any}
              />
              <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:border-transparent"
                style={{ '--tw-ring-color': colors.primary } as any}>
                <option>All members</option>
                <option>Team leads</option>
                <option>Admins only</option>
              </select>
              <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:border-transparent"
                style={{ '--tw-ring-color': colors.primary } as any}>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
                <option value="low">Low Priority</option>
              </select>
              <input
                type="number"
                placeholder="Points reward"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:border-transparent"
                style={{ '--tw-ring-color': colors.primary } as any}
              />
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowAddTask(false)}
                  className="flex-1 px-6 py-3 border-2 border-gray-200 text-gray-700 rounded-2xl hover:bg-gray-50 transition-all font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowAddTask(false)}
                  className="flex-1 px-6 py-3 text-white rounded-2xl transition-all hover:scale-105 hover:shadow-xl font-medium"
                  style={{
                    background: `linear-gradient(to right, ${colors.primary}, ${colors.primaryDark})`
                  }}
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}