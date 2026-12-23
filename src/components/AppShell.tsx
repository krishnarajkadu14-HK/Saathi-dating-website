import { ReactNode } from 'react';
import { BrandMark, Icon, SafeImage } from './Common';
import type { RouteView, UserProfile } from '../types';

type AppTab = Extract<RouteView, 'dashboard' | 'discover' | 'matches' | 'messages' | 'settings'>;

interface AppShellProps {
  activeTab: AppTab;
  user: UserProfile;
  unreadTotal: number;
  onNavigate: (view: RouteView) => void;
  children: ReactNode;
  fullBleed?: boolean;
}

const NAV_ITEMS: { id: AppTab; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'Profile', icon: 'person' },
  { id: 'discover', label: 'Discover', icon: 'explore' },
  { id: 'matches', label: 'Matches', icon: 'favorite' },
  { id: 'messages', label: 'Messages', icon: 'chat_bubble' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];

export function AppShell({
  activeTab,
  user,
  unreadTotal,
  onNavigate,
  children,
  fullBleed = false,
}: AppShellProps) {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-surface text-light-on-surface">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:justify-between border-r border-light-outline-variant/50 bg-light-surface-container-lowest p-gutter-lg min-h-screen sticky top-0 h-screen">
        <div className="flex flex-col gap-gutter-xl">
          <div className="px-gutter-sm">
            <BrandMark onClick={() => onNavigate('dashboard')} />
          </div>

          <nav aria-label="App navigation" className="flex flex-col gap-gutter-xs">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center justify-between gap-gutter-md rounded-full px-gutter-md py-3 font-label text-label-lg transition-colors duration-state-change cursor-pointer ${
                    isActive
                      ? 'bg-blush-tint text-light-primary'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                  }`}
                >
                  <span className="flex items-center gap-gutter-md">
                    <Icon name={item.icon} filled={isActive} />
                    <span className="whitespace-nowrap shrink-0">{item.label}</span>
                  </span>
                  {item.id === 'messages' && unreadTotal > 0 && (
                    <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                      {unreadTotal}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('profile-creation')}
          className="flex items-center gap-gutter-md rounded-xl border border-light-outline-variant/50 bg-light-surface-container-low p-gutter-sm text-left transition-colors duration-state-change hover:border-light-primary/40 cursor-pointer"
        >
          <SafeImage
            src={user.photo}
            alt={user.name}
            fallbackName={user.name}
            className="h-10 w-10 rounded-full object-cover shrink-0"
          />
          <div className="min-w-0">
            <p className="font-title text-title-md text-light-on-surface truncate">{user.name}</p>
            <p className="font-label text-label-md text-light-on-surface-variant truncate">
              {user.shortLocation}
            </p>
          </div>
        </button>
      </aside>

      {/* Mobile Top Header */}
      <header className="lg:hidden sticky top-0 z-20 flex items-center justify-between border-b border-light-outline-variant/40 bg-light-surface-container-lowest px-gutter-md py-3">
        <BrandMark size="sm" onClick={() => onNavigate('dashboard')} />
        <button
          type="button"
          aria-label="Edit profile"
          onClick={() => onNavigate('profile-creation')}
          className="rounded-full overflow-hidden border border-light-outline-variant shrink-0 cursor-pointer"
        >
          <SafeImage
            src={user.photo}
            alt={user.name}
            fallbackName={user.name}
            className="h-9 w-9 object-cover"
          />
        </button>
      </header>

      {/* Main Content */}
      <main
        className={
          fullBleed
            ? 'flex-1 p-gutter-md pb-24 lg:p-gutter-lg lg:pb-gutter-lg'
            : 'flex-1 px-gutter-md py-gutter-lg pb-24 lg:px-gutter-xl lg:py-gutter-xl lg:pb-gutter-xl'
        }
      >
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-light-outline-variant/50 bg-light-surface-container-lowest"
      >
        <div className="grid grid-cols-5 py-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center gap-0.5 py-1 cursor-pointer ${
                  isActive ? 'text-light-primary' : 'text-light-on-surface-variant'
                }`}
              >
                <Icon name={item.icon} filled={isActive} className="text-title-lg" />
                <span className="font-label text-label-sm">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
