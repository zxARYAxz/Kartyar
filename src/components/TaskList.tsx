import { useState } from 'react';
import { Plus, Calendar, Clock, Flag, X, CheckCircle2, Circle } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface Task {
  id: number;
  title: string;
  date: string;
  priority: 'low' | 'medium' | 'high';
  duration: string;
  completed: boolean;
}

interface TaskListProps {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
  onAddTask: (task: Omit<Task, 'id' | 'completed'>) => void;
}

export default function TaskList({ tasks, setTasks, onAddTask }: TaskListProps) {
  const [isAddingTask, setIsAddingTask] = useState(false);
  const { colors } = useTheme();
  const [newTask, setNewTask] = useState({
    title: '',
    date: '2025-12-27',
    priority: 'medium' as 'low' | 'medium' | 'high',
    duration: '1h',
  });

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleAddTask = () => {
    if (newTask.title.trim()) {
      onAddTask(newTask);
      setNewTask({ title: '', date: '2025-12-27', priority: 'medium', duration: '1h' });
      setIsAddingTask(false);
    }
  };

  const priorityColors = {
    low: { bg: 'from-gray-100 to-gray-50', text: 'text-gray-700', border: 'border-gray-300' },
    medium: { bg: `from-[${colors.secondary}]/10 to-[${colors.secondary}]/5`, text: colors.secondary, border: colors.secondary },
    high: { bg: `from-[${colors.accent2}]/10 to-[${colors.accent2}]/5`, text: colors.accent2, border: colors.accent2 },
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{
            background: `linear-gradient(to br, ${colors.accent}, ${colors.accent}dd)`
          }}>
            <CheckCircle2 className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-gray-900">Your Tasks</h3>
        </div>
        <button
          onClick={() => setIsAddingTask(!isAddingTask)}
          className={`p-2 rounded-xl transition-all hover:scale-110 ${
            isAddingTask 
              ? 'bg-red-50 text-red-600 hover:bg-red-100' 
              : 'text-white hover:shadow-md'
          }`}
          style={!isAddingTask ? {
            background: `linear-gradient(to br, ${colors.primary}10, ${colors.secondary}10)`,
            color: colors.primary
          } : {}}
        >
          {isAddingTask ? (
            <X className="w-5 h-5" />
          ) : (
            <Plus className="w-5 h-5" />
          )}
        </button>
      </div>

      {isAddingTask && (
        <div className="bg-gradient-to-br from-gray-50 to-white p-5 rounded-2xl border-2 border-dashed border-gray-300 space-y-3 shadow-lg animate-in slide-in-from-top duration-300">
          <input
            type="text"
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
            placeholder="Task title"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:border-transparent bg-white shadow-sm"
            style={{ '--tw-ring-color': colors.primary } as any}
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="date"
              value={newTask.date}
              onChange={(e) => setNewTask({ ...newTask, date: e.target.value })}
              className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:border-transparent bg-white shadow-sm"
              style={{ '--tw-ring-color': colors.primary } as any}
            />
            <input
              type="text"
              value={newTask.duration}
              onChange={(e) => setNewTask({ ...newTask, duration: e.target.value })}
              placeholder="Duration"
              className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:border-transparent bg-white shadow-sm"
              style={{ '--tw-ring-color': colors.primary } as any}
            />
          </div>
          <select
            value={newTask.priority}
            onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as any })}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:border-transparent bg-white shadow-sm"
            style={{ '--tw-ring-color': colors.primary } as any}
          >
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
          <button
            onClick={handleAddTask}
            className="w-full text-white py-3 rounded-xl hover:shadow-lg transition-all hover:scale-105"
            style={{
              background: `linear-gradient(to right, ${colors.primary}, ${colors.primaryDark})`
            }}
          >
            Add Task
          </button>
        </div>
      )}

      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`group p-4 rounded-2xl border-2 transition-all hover:shadow-lg ${
              task.completed
                ? 'bg-gradient-to-r from-gray-50 to-gray-100 border-gray-200 opacity-75'
                : 'bg-white border-transparent hover:scale-102'
            }`}
            style={!task.completed ? {
              borderColor: `${colors.primary}33`
            } : {}}
          >
            <div className="flex items-start gap-3">
              <button
                onClick={() => toggleTask(task.id)}
                className="mt-0.5 transition-all hover:scale-110"
              >
                {task.completed ? (
                  <CheckCircle2 className="w-6 h-6" style={{ color: colors.primary }} />
                ) : (
                  <Circle className="w-6 h-6 text-gray-300" style={{
                    color: 'inherit'
                  }} 
                  onMouseEnter={(e) => e.currentTarget.style.color = colors.primary}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#D1D5DB'}
                  />
                )}
              </button>
              <div className="flex-1 min-w-0">
                <h4 className={`text-gray-900 mb-2 transition-all ${task.completed ? 'line-through opacity-50' : ''}`}>
                  {task.title}
                </h4>
                <div className="flex flex-wrap gap-2 text-sm">
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-gray-600" style={{
                    background: `linear-gradient(to right, ${colors.primary}10, transparent)`
                  }}>
                    <Calendar className="w-4 h-4" />
                    {new Date(task.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-gray-600" style={{
                    background: `linear-gradient(to right, ${colors.secondary}10, transparent)`
                  }}>
                    <Clock className="w-4 h-4" />
                    {task.duration}
                  </span>
                  <span className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1.5 border ${
                    task.priority === 'low' ? 'bg-gradient-to-r from-gray-100 to-gray-50 text-gray-700 border-gray-300' : ''
                  }`}
                  style={task.priority !== 'low' ? {
                    background: `linear-gradient(to right, ${priorityColors[task.priority].text}10, ${priorityColors[task.priority].text}05)`,
                    color: priorityColors[task.priority].text,
                    borderColor: priorityColors[task.priority].border
                  } : {}}
                  >
                    <Flag className="w-3 h-3" />
                    {task.priority}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}