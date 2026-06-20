import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

interface CalendarProps {
  viewMode: 'day' | 'week' | 'month';
  setViewMode: (mode: 'day' | 'week' | 'month') => void;
}

export default function Calendar({ viewMode, setViewMode }: CalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 11, 27)); // Dec 27, 2025
  const { colors } = useTheme();

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const navigateMonth = (direction: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1));
  };

  const renderCalendar = () => {
    const calendarDays = [];
    
    // Empty cells for days before the first day of month
    for (let i = 0; i < firstDayOfMonth; i++) {
      calendarDays.push(<div key={`empty-${i}`} className="h-10" />);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const isToday = day === 27 && currentDate.getMonth() === 11;
      calendarDays.push(
        <button
          key={day}
          className={`h-10 flex items-center justify-center rounded-xl transition-all relative group ${
            isToday
              ? 'text-white shadow-lg scale-110'
              : 'text-gray-700 hover:scale-105'
          }`}
          style={isToday ? {
            background: `linear-gradient(to br, ${colors.primary}, ${colors.primaryDark})`
          } : {}}
          onMouseEnter={(e) => {
            if (!isToday) {
              e.currentTarget.style.background = `linear-gradient(to br, ${colors.primary}10, ${colors.secondary}10)`;
            }
          }}
          onMouseLeave={(e) => {
            if (!isToday) {
              e.currentTarget.style.background = '';
            }
          }}
        >
          {day}
          {isToday && (
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full" />
          )}
        </button>
      );
    }

    return calendarDays;
  };

  return (
    <div className="space-y-4">
      {/* Header with icon */}
      <div className="flex items-center gap-2 mb-2">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md" style={{
          backgroundColor: colors.primary
        }}>
          <CalendarIcon className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-gray-900">Calendar</h3>
      </div>

      {/* View Mode Toggle with modern design */}
      <div className="flex gap-2 bg-gradient-to-r from-gray-100 to-gray-50 p-1.5 rounded-xl shadow-inner">
        {(['day', 'week', 'month'] as const).map((mode) => (
          <button
            key={mode}
            onClick={() => setViewMode(mode)}
            className={`flex-1 py-2.5 px-3 rounded-lg capitalize transition-all ${
              viewMode === mode
                ? 'bg-white shadow-lg scale-105'
                : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
            }`}
            style={viewMode === mode ? { color: colors.primary } : {}}
          >
            {mode}
          </button>
        ))}
      </div>

      {/* Calendar Header with modern styling */}
      <div className="flex items-center justify-between rounded-xl p-3" style={{
        background: `linear-gradient(to right, ${colors.primary}08, ${colors.secondary}08)`
      }}>
        <h3 className="text-gray-900">
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h3>
        <div className="flex gap-2">
          <button
            onClick={() => navigateMonth(-1)}
            className="p-2 rounded-lg transition-all hover:scale-110 backdrop-blur-sm border"
            style={{
              background: `linear-gradient(to br, ${colors.primary}30, ${colors.secondary}30)`,
              borderColor: `${colors.primary}40`
            }}
          >
            <ChevronLeft className="w-5 h-5" style={{ color: colors.primary }} />
          </button>
          <button
            onClick={() => navigateMonth(1)}
            className="p-2 rounded-lg transition-all hover:scale-110 backdrop-blur-sm border"
            style={{
              background: `linear-gradient(to br, ${colors.primary}30, ${colors.secondary}30)`,
              borderColor: `${colors.primary}40`
            }}
          >
            <ChevronRight className="w-5 h-5" style={{ color: colors.primary }} />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      {viewMode === 'month' && (
        <div className="rounded-2xl p-4 shadow-lg border backdrop-blur-sm" style={{
          background: `linear-gradient(to br, ${colors.primary}08, ${colors.secondary}08, ${colors.accent}05)`,
          borderColor: `${colors.primary}20`
        }}>
          <div className="grid grid-cols-7 gap-1 mb-2">
            {days.map((day) => (
              <div key={day} className="text-center text-gray-800 text-xs py-2 font-medium">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {renderCalendar()}
          </div>
        </div>
      )}

      {viewMode === 'week' && (
        <div className="space-y-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
            <div
              key={day}
              className={`flex items-center justify-between p-4 rounded-xl transition-all border ${
                index === 4 
                  ? 'shadow-lg scale-105' 
                  : 'hover:shadow-md hover:scale-102'
              }`}
              style={index === 4 ? {
                background: `linear-gradient(to right, ${colors.primary}, ${colors.primaryDark})`,
                borderColor: `${colors.primary}60`
              } : {
                background: `linear-gradient(to right, ${colors.primary}05, ${colors.secondary}05)`,
                borderColor: `${colors.primary}20`
              }}
            >
              <span className={index === 4 ? 'text-white' : 'text-gray-900'}>{day}</span>
              <span className={index === 4 ? 'text-white/90' : 'text-gray-600'}>Dec {22 + index}</span>
            </div>
          ))}
        </div>
      )}

      {viewMode === 'day' && (
        <div className="space-y-3">
          <div className="p-6 rounded-2xl text-center shadow-xl relative overflow-hidden border" style={{
            background: `linear-gradient(to br, ${colors.primary}15, ${colors.secondary}15, ${colors.accent}10)`,
            borderColor: `${colors.primary}30`
          }}>
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full -mr-16 -mt-16" style={{
              background: `${colors.secondary}20`
            }} />
            <div className="relative">
              <div className="text-5xl mb-2" style={{ color: colors.primary }}>27</div>
              <div className="text-gray-700">Saturday, December</div>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="p-3 rounded-xl border-l-4 hover:shadow-md transition-all" style={{
              background: `linear-gradient(to right, ${colors.secondary}10, transparent)`,
              borderColor: colors.secondary
            }}>
              <p className="text-gray-900">9:00 AM - Morning routine</p>
            </div>
            <div className="p-3 rounded-xl border-l-4 hover:shadow-md transition-all" style={{
              background: `linear-gradient(to right, ${colors.accent}10, transparent)`,
              borderColor: colors.accent
            }}>
              <p className="text-gray-900">2:00 PM - Team meeting</p>
            </div>
            <div className="p-3 rounded-xl border-l-4 hover:shadow-md transition-all" style={{
              background: `linear-gradient(to right, ${colors.accent2}10, transparent)`,
              borderColor: colors.accent2
            }}>
              <p className="text-gray-900">5:00 PM - Gym</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}