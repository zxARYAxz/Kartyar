import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Check, X, Trophy, CalendarDays } from 'lucide-react';
import Sidebar from './Sidebar';
import Calendar from './Calendar';
import { useTheme } from '../contexts/ThemeContext';

interface ChatPageProps {
  currentUser: any;
  kartyar: any;
}

export default function ChatPage({ currentUser, kartyar }: ChatPageProps) {
  const navigate = useNavigate();
  const { colors } = useTheme();
  const [message, setMessage] = useState('');
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('week');
  const [showStartRaceModal, setShowStartRaceModal] = useState(false);
  const [showViewScheduleModal, setShowViewScheduleModal] = useState(false);
  
  const [messages, setMessages] = useState([
    { id: 1, sender: 'them', text: 'Hey! Ready to tackle today\'s tasks?', time: '9:30 AM' },
    { id: 2, sender: 'me', text: 'Absolutely! Just finished my morning routine', time: '9:32 AM' },
    { id: 3, sender: 'them', text: 'Nice! I\'m about to start the project proposal', time: '9:35 AM' },
  ]);

  const [kartyarTasks] = useState([
    { id: 1, title: 'Morning yoga session', date: '2025-12-27', priority: 'medium', duration: '30min', completed: false },
    { id: 2, title: 'Project proposal draft', date: '2025-12-27', priority: 'high', duration: '2h', completed: false },
    { id: 3, title: 'Grocery shopping', date: '2025-12-28', priority: 'low', duration: '1h', completed: false },
    { id: 4, title: 'Team standup meeting', date: '2025-12-27', priority: 'high', duration: '30min', completed: true },
  ]);

  const [myTasks] = useState([
    { id: 1, title: 'Complete project proposal', date: '2025-12-28', priority: 'high', duration: '2h', completed: false },
    { id: 2, title: 'Team meeting preparation', date: '2025-12-29', priority: 'medium', duration: '1h', completed: false },
    { id: 3, title: 'Code review', date: '2025-12-27', priority: 'high', duration: '3h', completed: true },
    { id: 4, title: 'Gym workout', date: '2025-12-28', priority: 'low', duration: '1h', completed: false },
    { id: 5, title: 'Read documentation', date: '2025-12-30', priority: 'medium', duration: '1.5h', completed: false },
  ]);

  const handleSendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, {
        id: messages.length + 1,
        sender: 'me',
        text: message,
        time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
      }]);
      setMessage('');
    }
  };

  const handleConfirmTask = (taskId: number) => {
    // Add points based on priority
    alert('Task confirmed! Points added to your Kartyar.');
  };

  const handleStartRace = (taskId: number) => {
    alert('Race started! You and your Kartyar will compete to complete this task first!');
    setShowStartRaceModal(false);
  };

  if (!kartyar) {
    return (
      <div className="flex h-screen bg-gray-50">
        <Sidebar currentUser={currentUser} kartyar={null} onSearchClick={() => navigate('/search')} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-600 mb-4">No Kartyar matched yet</p>
            <button
              onClick={() => navigate('/search')}
              className="bg-[#048A81] text-white px-6 py-3 rounded-xl hover:bg-[#037368] transition-colors"
            >
              Find a Kartyar
            </button>
          </div>
        </div>
      </div>
    );
  }

  const priorityPoints = {
    low: 10,
    medium: 25,
    high: 50,
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar currentUser={currentUser} kartyar={kartyar} onSearchClick={() => navigate('/search')} />

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Chat Section */}
        <div className="flex-1 flex flex-col bg-white border-r border-gray-200">
          {/* Chat Header */}
          <div className="p-4 md:p-6 border-b border-gray-200">
            <button
              onClick={() => navigate('/main')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="text-3xl">{kartyar.avatar}</div>
                <div>
                  <h2 className="text-gray-900">Your Kartyar: {kartyar.name}</h2>
                  <p className="text-sm text-gray-600">{kartyar.points} points</p>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={() => setShowStartRaceModal(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl shadow-lg hover:scale-105 transition-all border-2"
                  style={{ 
                    background: `linear-gradient(to br, ${colors.primary}15, ${colors.primaryDark}10)`,
                    borderColor: colors.primary,
                    color: colors.primary
                  }}
                >
                  <Trophy className="w-4 h-4" style={{ color: colors.primary }} />
                  <span className="hidden sm:inline">Start Race</span>
                </button>
                <button
                  onClick={() => setShowViewScheduleModal(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl shadow-lg hover:scale-105 transition-all border-2"
                  style={{ 
                    background: `linear-gradient(to br, ${colors.secondary}15, ${colors.accent}10)`,
                    borderColor: colors.secondary,
                    color: colors.secondary
                  }}
                >
                  <CalendarDays className="w-4 h-4" style={{ color: colors.secondary }} />
                  <span className="hidden sm:inline">View Schedule</span>
                </button>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-auto p-4 md:p-6 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs md:max-w-md px-4 py-3 rounded-2xl`}
                  style={msg.sender === 'me' ? {
                    background: `linear-gradient(to br, ${colors.primary}20, ${colors.primaryDark}15)`,
                    border: `2px solid ${colors.primary}40`
                  } : {
                    background: `linear-gradient(to br, ${colors.secondary}15, ${colors.accent}10)`,
                    border: `1px solid ${colors.secondary}30`
                  }}
                >
                  <p className="mb-1" style={{ color: msg.sender === 'me' ? colors.primaryDark : colors.secondary }}>
                    {msg.text}
                  </p>
                  <p className="text-xs" style={{ 
                    color: msg.sender === 'me' ? `${colors.primary}90` : `${colors.secondary}80`
                  }}>
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-4 md:p-6 border-t border-gray-200">
            <div className="flex gap-3">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type a message..."
                className="flex-1 px-4 py-3 border-2 rounded-xl focus:outline-none transition-all"
                style={{ 
                  borderColor: `${colors.primary}60`,
                  background: `linear-gradient(to br, ${colors.primary}08, ${colors.secondary}05)`,
                  outlineColor: colors.primary
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = colors.primary;
                  e.target.style.boxShadow = `0 0 0 3px ${colors.primary}20`;
                  e.target.style.background = `linear-gradient(to br, ${colors.primary}12, ${colors.secondary}08)`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = `${colors.primary}60`;
                  e.target.style.boxShadow = 'none';
                  e.target.style.background = `linear-gradient(to br, ${colors.primary}08, ${colors.secondary}05)`;
                }}
              />
              <button
                onClick={handleSendMessage}
                className="px-6 py-3 rounded-xl transition-all hover:scale-105 shadow-lg border-2"
                style={{
                  background: `linear-gradient(to br, ${colors.primary}15, ${colors.primaryDark}10)`,
                  borderColor: colors.primary
                }}
              >
                <Send className="w-5 h-5" style={{ color: colors.primary }} />
              </button>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Calendar & Tasks */}
        <div className="hidden md:flex md:flex-col w-96 bg-white overflow-auto">
          <div className="p-6">
            <Calendar viewMode={viewMode} setViewMode={setViewMode} />
          </div>

          <div className="flex-1 p-6 border-t border-gray-200">
            <h3 className="text-gray-900 mb-4">Your Kartyar's Tasks</h3>
            <div className="space-y-3">
              {kartyarTasks.map((task) => (
                <div
                  key={task.id}
                  className={`p-4 rounded-xl border ${
                    task.completed ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className={`text-gray-900 text-sm ${task.completed ? 'line-through opacity-50' : ''}`}>
                      {task.title}
                    </h4>
                    {!task.completed && (
                      <button
                        onClick={() => handleConfirmTask(task.id)}
                        className="text-[#048A81] hover:text-[#037368] p-1"
                        title="Confirm completion"
                      >
                        <Check className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs text-gray-600">
                    <span>{task.duration}</span>
                    <span className={`px-2 py-0.5 rounded-full ${
                      task.priority === 'high' ? 'bg-[#CDA2AB]/10 text-[#CDA2AB]' :
                      task.priority === 'medium' ? 'bg-[#54C6EB]/10 text-[#54C6EB]' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {task.priority} ({priorityPoints[task.priority]} pts)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Tasks View */}
        <div className="md:hidden p-4 border-t border-gray-200 bg-white">
          <h3 className="text-gray-900 mb-3">Kartyar's Tasks</h3>
          <div className="space-y-2 max-h-48 overflow-auto">
            {kartyarTasks.filter(t => !t.completed).map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-900">{task.title}</span>
                <button
                  onClick={() => handleConfirmTask(task.id)}
                  className="text-[#048A81] p-1"
                >
                  <Check className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Start Race Modal */}
      {showStartRaceModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between" style={{
              background: `linear-gradient(to right, ${colors.primary}10, ${colors.secondary}10)`
            }}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg border-2" style={{
                  background: `linear-gradient(to br, ${colors.primary}15, ${colors.primaryDark}10)`,
                  borderColor: colors.primary
                }}>
                  <Trophy className="w-6 h-6" style={{ color: colors.primary }} />
                </div>
                <div>
                  <h2 className="text-gray-900">Start a Race</h2>
                  <p className="text-sm text-gray-600">Choose a task to compete with {kartyar.name}</p>
                </div>
              </div>
              <button
                onClick={() => setShowStartRaceModal(false)}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            
            <div className="p-6 overflow-auto max-h-[calc(80vh-120px)]">
              <h3 className="text-gray-700 mb-4">Select a task to race:</h3>
              <div className="space-y-3">
                {myTasks.filter(t => !t.completed).map((task) => (
                  <div
                    key={task.id}
                    className="p-4 rounded-2xl border-2 hover:scale-102 transition-all cursor-pointer"
                    style={{
                      borderColor: `${colors.primary}20`,
                      background: `linear-gradient(to right, ${colors.primary}05, transparent)`
                    }}
                    onClick={() => handleStartRace(task.id)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-gray-900">{task.title}</h4>
                      <Trophy className="w-5 h-5 flex-shrink-0" style={{ color: colors.accent }} />
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="px-3 py-1 rounded-full" style={{
                        background: `${colors.secondary}15`,
                        color: colors.secondary
                      }}>
                        {task.duration}
                      </span>
                      <span className="px-3 py-1 rounded-full" style={{
                        background: task.priority === 'high' ? `${colors.primary}15` :
                                   task.priority === 'medium' ? `${colors.accent}15` : `${colors.accent2}15`,
                        color: task.priority === 'high' ? colors.primary :
                               task.priority === 'medium' ? colors.accent : colors.accent2
                      }}>
                        {task.priority} ({priorityPoints[task.priority]} pts)
                      </span>
                      <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700">
                        {task.date}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Schedule Modal */}
      {showViewScheduleModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between" style={{
              background: `linear-gradient(to right, ${colors.secondary}10, ${colors.accent}10)`
            }}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg border-2" style={{
                  background: `linear-gradient(to br, ${colors.secondary}15, ${colors.accent}10)`,
                  borderColor: colors.secondary
                }}>
                  <CalendarDays className="w-6 h-6" style={{ color: colors.secondary }} />
                </div>
                <div>
                  <h2 className="text-gray-900">{kartyar.name}'s Schedule</h2>
                  <p className="text-sm text-gray-600">View their tasks organized by date</p>
                </div>
              </div>
              <button
                onClick={() => setShowViewScheduleModal(false)}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            
            <div className="p-6 overflow-auto max-h-[calc(80vh-120px)]">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Calendar View */}
                <div>
                  <h3 className="text-gray-700 mb-4">Calendar</h3>
                  <Calendar viewMode={viewMode} setViewMode={setViewMode} />
                </div>
                
                {/* Tasks Organized by Date */}
                <div>
                  <h3 className="text-gray-700 mb-4">Tasks by Date</h3>
                  <div className="space-y-4">
                    {Object.entries(
                      kartyarTasks.reduce((acc, task) => {
                        if (!acc[task.date]) acc[task.date] = [];
                        acc[task.date].push(task);
                        return acc;
                      }, {} as Record<string, typeof kartyarTasks>)
                    ).sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
                    .map(([date, tasks]) => (
                      <div key={date}>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: colors.primary }} />
                          <p className="text-gray-900">{new Date(date).toLocaleDateString('en-US', { 
                            weekday: 'short', 
                            month: 'short', 
                            day: 'numeric' 
                          })}</p>
                        </div>
                        <div className="space-y-2 ml-4">
                          {tasks.map((task) => (
                            <div
                              key={task.id}
                              className={`p-3 rounded-xl border ${
                                task.completed ? 'bg-gray-50 border-gray-200' : 'border-gray-200'
                              }`}
                              style={!task.completed ? {
                                background: `linear-gradient(to right, ${colors.secondary}08, transparent)`
                              } : {}}
                            >
                              <h4 className={`text-sm text-gray-900 mb-1 ${task.completed ? 'line-through opacity-50' : ''}`}>
                                {task.title}
                              </h4>
                              <div className="flex gap-2 text-xs text-gray-600">
                                <span>{task.duration}</span>
                                <span className="px-2 py-0.5 rounded-full" style={{
                                  background: task.priority === 'high' ? `${colors.primary}15` :
                                             task.priority === 'medium' ? `${colors.accent}15` : `${colors.accent2}15`,
                                  color: task.priority === 'high' ? colors.primary :
                                         task.priority === 'medium' ? colors.accent : colors.accent2
                                }}>
                                  {task.priority}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}