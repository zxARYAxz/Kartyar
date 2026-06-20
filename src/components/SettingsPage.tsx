import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Palette, Check } from 'lucide-react';
import Sidebar from './Sidebar';
import { useTheme, Theme } from '../contexts/ThemeContext';

interface SettingsPageProps {
  currentUser: any;
}

export default function SettingsPage({ currentUser }: SettingsPageProps) {
  const navigate = useNavigate();
  const { theme, setTheme, colors } = useTheme();

  const themes: { name: Theme; label: string; preview: string[] }[] = [
    {
      name: 'colorful',
      label: 'Colorful',
      preview: ['#048A81', '#54C6EB', '#8A89C0', '#CDA2AB'],
    },
    {
      name: 'blue',
      label: 'Ocean Blue',
      preview: ['#1E40AF', '#3B82F6', '#0EA5E9', '#06B6D4'],
    },
    {
      name: 'red',
      label: 'Crimson Red',
      preview: ['#DC2626', '#F97316', '#FB923C', '#FBBF24'],
    },
    {
      name: 'green',
      label: 'Forest Green',
      preview: ['#059669', '#10B981', '#22C55E', '#84CC16'],
    },
  ];

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar currentUser={currentUser} kartyar={null} onSearchClick={() => navigate('/search')} />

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
                  <Palette className="w-7 h-7 text-white" />
                </div>
                <h1 className="text-gray-900">Settings</h1>
              </div>
              <p className="text-gray-600">
                Customize your Kartyar experience
              </p>
            </div>
          </div>

          {/* Theme Selection */}
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-gray-100">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{
                background: `linear-gradient(to br, ${colors.primary}, ${colors.secondary})`
              }}>
                <Palette className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-gray-900">Theme</h2>
            </div>

            <p className="text-gray-600 mb-6">
              Choose a color theme that suits your style. The theme will be applied across the entire application.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {themes.map((themeOption) => (
                <button
                  key={themeOption.name}
                  onClick={() => setTheme(themeOption.name)}
                  className={`group relative p-6 rounded-2xl border-2 transition-all ${
                    theme === themeOption.name
                      ? 'border-gray-900 shadow-lg scale-105'
                      : 'border-gray-200 hover:border-gray-300 hover:shadow-md hover:scale-102'
                  }`}
                >
                  {theme === themeOption.name && (
                    <div className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center shadow-lg" style={{
                      background: `linear-gradient(to br, ${themeOption.preview[0]}, ${themeOption.preview[1]})`
                    }}>
                      <Check className="w-5 h-5 text-white" />
                    </div>
                  )}

                  <h3 className="text-gray-900 mb-4 text-left">{themeOption.label}</h3>
                  
                  <div className="flex gap-2">
                    {themeOption.preview.map((color, index) => (
                      <div
                        key={index}
                        className="flex-1 h-16 rounded-xl shadow-md transition-transform group-hover:scale-110"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>

                  <p className="text-gray-500 text-sm mt-4 text-left">
                    {themeOption.name === 'colorful' && 'Original vibrant theme with multiple colors'}
                    {themeOption.name === 'blue' && 'Professional blue tones for a calm experience'}
                    {themeOption.name === 'red' && 'Bold and energetic red palette'}
                    {themeOption.name === 'green' && 'Natural green shades for a fresh look'}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Preview Section */}
          <div className="mt-6 bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-gray-100">
            <h3 className="text-gray-900 mb-4">Live Preview</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl shadow-lg text-white text-center" style={{
                background: `linear-gradient(to br, ${colors.primary}, ${colors.primaryDark})`
              }}>
                <div className="text-2xl mb-2">🎯</div>
                <p className="text-sm">Primary</p>
              </div>
              <div className="p-4 rounded-2xl shadow-lg text-white text-center" style={{
                background: `linear-gradient(to br, ${colors.secondary}, ${colors.secondary}dd)`
              }}>
                <div className="text-2xl mb-2">💬</div>
                <p className="text-sm">Secondary</p>
              </div>
              <div className="p-4 rounded-2xl shadow-lg text-white text-center" style={{
                background: `linear-gradient(to br, ${colors.accent}, ${colors.accent}dd)`
              }}>
                <div className="text-2xl mb-2">👥</div>
                <p className="text-sm">Accent</p>
              </div>
              <div className="p-4 rounded-2xl shadow-lg text-white text-center" style={{
                background: `linear-gradient(to br, ${colors.accent2}, ${colors.accent2}dd)`
              }}>
                <div className="text-2xl mb-2">🏆</div>
                <p className="text-sm">Accent 2</p>
              </div>
            </div>
          </div>

          {/* Additional Settings Placeholder */}
          <div className="mt-6 bg-gradient-to-r from-gray-50 to-white rounded-3xl p-6 md:p-8 shadow-lg border border-gray-100">
            <h3 className="text-gray-900 mb-2">More Settings Coming Soon</h3>
            <p className="text-gray-600">
              We're working on adding more customization options including notifications, privacy settings, and more!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}