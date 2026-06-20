import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, Plus, Crown } from 'lucide-react';
import Sidebar from './Sidebar';
import { useTheme } from '../contexts/ThemeContext';

interface CommunityPageProps {
  currentUser: any;
}

export default function CommunityPage({ currentUser }: CommunityPageProps) {
  const navigate = useNavigate();
  const { colors } = useTheme();
  
  const [communities] = useState([
    {
      id: 'comm1',
      title: 'Tech Innovators',
      description: 'A community for developers and tech enthusiasts',
      members: 24,
      topMembers: [
        { name: 'Sarah Chen', points: 2340, avatar: '👩' },
        { name: 'Mike Williams', points: 2150, avatar: '👨' },
        { name: 'Emma Davis', points: 1980, avatar: '👱‍♀️' },
      ],
      userRole: 'admin',
      colorIndex: 0  // Use primary color
    },
    {
      id: 'comm2',
      title: 'Fitness Warriors',
      description: 'Stay fit and motivated together',
      members: 18,
      topMembers: [
        { name: 'James Wilson', points: 1840, avatar: '👦' },
        { name: 'Lisa Brown', points: 1720, avatar: '👧' },
        { name: 'Tom Anderson', points: 1650, avatar: '👨‍🦰' },
      ],
      userRole: 'member',
      colorIndex: 1  // Use secondary color
    },
    {
      id: 'comm3',
      title: 'Smith Family',
      description: 'Our family accountability group',
      members: 5,
      topMembers: [
        { name: 'Dad', points: 980, avatar: '👨‍🦳' },
        { name: 'Mom', points: 1120, avatar: '👩‍🦳' },
        { name: 'Sister', points: 850, avatar: '👧' },
      ],
      userRole: 'member',
      colorIndex: 2  // Use accent color
    },
  ]);

  const getCommunityColor = (index: number) => {
    const colorMap = [colors.primary, colors.secondary, colors.accent, colors.accent2];
    return colorMap[index % 4];
  };

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newCommunity, setNewCommunity] = useState({
    title: '',
    description: '',
  });

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar currentUser={currentUser} kartyar={null} onSearchClick={() => navigate('/search')} />

      <div className="flex-1 overflow-auto p-4 md:p-8">
        <div className="max-w-5xl mx-auto">
          <button
            onClick={() => navigate('/main')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Main Menu
          </button>

          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="text-gray-900 mb-2">Communities</h1>
              <p className="text-gray-600">
                Collaborate with teams, families, and groups
              </p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="text-white px-6 py-3 rounded-2xl transition-all hover:scale-105 hover:shadow-xl flex items-center gap-2 justify-center md:justify-start font-medium"
              style={{
                background: `linear-gradient(to right, ${colors.primary}, ${colors.primaryDark})`
              }}
            >
              <Plus className="w-5 h-5" />
              Create Community
            </button>
          </div>

          {/* Communities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {communities.map((community) => (
              <div
                key={community.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => navigate(`/community/${community.id}`)}
              >
                <div
                  className="h-24 p-6 text-white relative"
                  style={{ backgroundColor: getCommunityColor(community.colorIndex) }}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="mb-1">{community.title}</h3>
                      <div className="flex items-center gap-2 text-white/90 text-sm">
                        <Users className="w-4 h-4" />
                        {community.members} members
                      </div>
                    </div>
                    {community.userRole === 'admin' && (
                      <div className="bg-white/20 px-3 py-1 rounded-full flex items-center gap-1 text-sm">
                        <Crown className="w-4 h-4" />
                        Admin
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-gray-600 text-sm mb-4">{community.description}</p>

                  <div className="space-y-2">
                    <p className="text-gray-900 text-sm">Top Members</p>
                    {community.topMembers.map((member, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{member.avatar}</span>
                          <span className="text-gray-900 text-sm">{member.name}</span>
                        </div>
                        <span className="text-sm" style={{ color: getCommunityColor(community.colorIndex) }}>
                          {member.points} pts
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Create Community Modal */}
      {showCreateModal && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setShowCreateModal(false)}
        >
          <div
            className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-gray-900 mb-6">Create New Community</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2 font-medium">Community Name</label>
                <input
                  type="text"
                  value={newCommunity.title}
                  onChange={(e) => setNewCommunity({ ...newCommunity, title: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:border-transparent transition-all"
                  placeholder="Enter community name"
                  style={{ '--tw-ring-color': colors.primary } as any}
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 font-medium">Description</label>
                <textarea
                  value={newCommunity.description}
                  onChange={(e) => setNewCommunity({ ...newCommunity, description: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:border-transparent resize-none transition-all"
                  rows={3}
                  placeholder="Describe your community"
                  style={{ '--tw-ring-color': colors.primary } as any}
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-6 py-3 border-2 border-gray-200 text-gray-700 rounded-2xl hover:bg-gray-50 transition-all font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    // Handle create community
                    setShowCreateModal(false);
                    setNewCommunity({ title: '', description: '' });
                  }}
                  className="flex-1 px-6 py-3 text-white rounded-2xl transition-all hover:scale-105 hover:shadow-xl font-medium"
                  style={{
                    background: `linear-gradient(to right, ${colors.primary}, ${colors.primaryDark})`
                  }}
                >
                  Create
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}