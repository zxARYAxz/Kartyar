import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Calendar from './Calendar';
import TaskList from './TaskList';
import { TrendingUp, Target, Users, Zap, Award, Activity } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface MainMenuProps {
  currentUser: any;
  kartyar: any;
  setKartyar: (kartyar: any) => void;
}

export default function MainMenu({ currentUser, kartyar, setKartyar }: MainMenuProps) {
  const navigate = useNavigate();
  const { colors } = useTheme();
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('week');
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Complete project proposal', date: '2025-12-28', priority: 'high', duration: '2h', completed: false },
    { id: 2, title: 'Team meeting preparation', date: '2025-12-29', priority: 'medium', duration: '1h', completed: false },
    { id: 3, title: 'Code review', date: '2025-12-27', priority: 'high', duration: '3h', completed: true },
    { id: 4, title: 'Gym workout', date: '2025-12-28', priority: 'low', duration: '1h', completed: false },
    { id: 5, title: 'Read documentation', date: '2025-12-30', priority: 'medium', duration: '1.5h', completed: false },
  ]);

  const handleAddTask = (newTask: any) => {
    setTasks([...tasks, { ...newTask, id: Date.now(), completed: false }]);
  };

  const completedTasks = tasks.filter(t => t.completed).length;
  const completionRate = Math.round((completedTasks / tasks.length) * 100);

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar 
        currentUser={currentUser} 
        kartyar={kartyar}
        onSearchClick={() => navigate('/search')}
      />

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Main Content */}
        <div className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto">
            {/* Welcome Header with modern design */}
            <div className="mb-8 relative">
              <div className="absolute inset-0 rounded-3xl blur-3xl opacity-20" style={{
                background: `linear-gradient(to right, ${colors.primary}, ${colors.secondary})`
              }} />
              <div className="relative bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg" style={{
                    backgroundColor: colors.primary
                  }}>
                    <Zap className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h1 className="text-gray-900 mb-1">
                      Welcome back, {currentUser.name.split(' ')[0]}! 👋
                    </h1>
                    <p className="text-gray-600">
                      {kartyar ? `You're matched with ${kartyar.name}` : "Let's make today productive"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Calendar & Tasks */}
            <div className="md:hidden space-y-6 mb-6">
              <Calendar viewMode={viewMode} setViewMode={setViewMode} />
              <TaskList tasks={tasks} setTasks={setTasks} onAddTask={handleAddTask} />
            </div>

            {/* Stats Cards with modern gradients */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 mb-8">
              <div className="rounded-2xl p-6 shadow-xl text-white relative overflow-hidden" style={{
                background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryDark} 100%)`
              }}>
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12" />
                <div className="relative">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="w-5 h-5 text-white/90" />
                    <p className="text-white/90 text-sm">Total Points</p>
                  </div>
                  <p className="text-white text-3xl font-semibold">{currentUser.points}</p>
                </div>
              </div>
              
              <div className="rounded-2xl p-6 shadow-xl text-white relative overflow-hidden" style={{
                background: `linear-gradient(135deg, ${colors.secondary} 0%, ${colors.secondary}dd 100%)`
              }}>
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12" />
                <div className="relative">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-5 h-5 text-white/90" />
                    <p className="text-white/90 text-sm">Tasks</p>
                  </div>
                  <p className="text-white text-3xl font-semibold">{completedTasks}/{tasks.length}</p>
                </div>
              </div>
              
              <div className="rounded-2xl p-6 shadow-xl text-white relative overflow-hidden" style={{
                background: `linear-gradient(135deg, ${colors.accent} 0%, ${colors.accent}dd 100%)`
              }}>
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12" />
                <div className="relative">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-5 h-5 text-white/90" />
                    <p className="text-white/90 text-sm">Kartyar</p>
                  </div>
                  <p className="text-white text-3xl font-semibold">{kartyar ? '1' : '0'}</p>
                </div>
              </div>
              
              <div className="rounded-2xl p-6 shadow-xl text-white relative overflow-hidden" style={{
                background: `linear-gradient(135deg, ${colors.accent2} 0%, ${colors.accent2}dd 100%)`
              }}>
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12" />
                <div className="relative">
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="w-5 h-5 text-white/90" />
                    <p className="text-white/90 text-sm">Completion</p>
                  </div>
                  <p className="text-white text-3xl font-semibold">{completionRate}%</p>
                </div>
              </div>
            </div>

            {/* Quick Actions with modern design */}
            <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{
                  background: `linear-gradient(to br, ${colors.primary}, ${colors.secondary})`
                }}>
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-gray-900">Quick Actions</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <button
                  onClick={() => navigate('/search')}
                  className="group p-6 bg-white rounded-2xl transition-all hover:scale-105 hover:shadow-xl border-2"
                  style={{
                    borderColor: `${colors.primary}30`
                  }}
                >
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-md mx-auto" style={{
                    backgroundColor: colors.primary
                  }}>
                    <Users className="w-7 h-7 text-white" />
                  </div>
                  <p className="font-medium" style={{ color: colors.primary }}>{kartyar ? 'Change' : 'Find'} Kartyar</p>
                </button>
                
                <button
                  onClick={() => navigate('/chat')}
                  disabled={!kartyar}
                  className={`group p-6 rounded-2xl transition-all border-2 ${
                    kartyar 
                      ? 'bg-white hover:scale-105 hover:shadow-xl'
                      : 'bg-gray-50 border-gray-200 cursor-not-allowed opacity-50'
                  }`}
                  style={kartyar ? {
                    borderColor: `${colors.secondary}30`
                  } : {}}
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-3 shadow-md transition-transform mx-auto ${
                    kartyar ? 'group-hover:scale-110' : ''
                  }`} style={kartyar ? {
                    backgroundColor: colors.secondary
                  } : { backgroundColor: '#D1D5DB' }}>
                    <TrendingUp className="w-7 h-7 text-white" />
                  </div>
                  <p className="font-medium" style={kartyar ? { color: colors.secondary } : { color: '#9CA3AF' }}>Chat</p>
                </button>
                
                <button
                  onClick={() => navigate('/friends')}
                  className="group p-6 bg-white rounded-2xl transition-all hover:scale-105 hover:shadow-xl border-2"
                  style={{
                    borderColor: `${colors.accent}30`
                  }}
                >
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-md mx-auto" style={{
                    backgroundColor: colors.accent
                  }}>
                    <Users className="w-7 h-7 text-white" />
                  </div>
                  <p className="font-medium" style={{ color: colors.accent }}>Friends</p>
                </button>
                
                <button
                  onClick={() => navigate('/community')}
                  className="group p-6 bg-white rounded-2xl transition-all hover:scale-105 hover:shadow-xl border-2"
                  style={{
                    borderColor: `${colors.accent2}30`
                  }}
                >
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-md mx-auto" style={{
                    backgroundColor: colors.accent2
                  }}>
                    <Award className="w-7 h-7 text-white" />
                  </div>
                  <p className="font-medium" style={{ color: colors.accent2 }}>Communities</p>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Desktop Only */}
        <div className="hidden md:block w-96 bg-white/50 backdrop-blur-sm border-l border-gray-200/50 overflow-auto p-6">
          <Calendar viewMode={viewMode} setViewMode={setViewMode} />
          <div className="mt-6">
            <TaskList tasks={tasks} setTasks={setTasks} onAddTask={handleAddTask} />
          </div>
        </div>
      </div>
    </div>
  );
}