import { NavLink, Outlet } from 'react-router-dom';
import { Home, Search, Library, Upload, User, LayoutDashboard, Music2, Heart, Clock, Plus } from 'lucide-react';
import { mockPlaylists } from '@/data';
import { usePlayer } from '@/hooks/usePlayer';
import MusicPlayer from './MusicPlayer';

const navItems = [
  { to: '/', icon: Home, label: 'Home', exact: true },
  { to: '/search', icon: Search, label: 'Search' },
  { to: '/library', icon: Library, label: 'Your Library' },
];

const secondaryItems = [
  { to: '/liked', icon: Heart, label: 'Liked Songs' },
  { to: '/recent', icon: Clock, label: 'Recently Played' },
  { to: '/upload', icon: Upload, label: 'Upload Music' },
];

export default function Layout() {
  const { currentSong } = usePlayer();
  const userPlaylists = mockPlaylists.filter(p => p.userId === 'u1');

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <aside className="w-60 shrink-0 flex flex-col bg-sidebar border-r border-sidebar-border overflow-hidden">
        {/* Logo */}
        <div className="px-6 py-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Music2 className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-sidebar-foreground font-bold text-xl tracking-tight">Soundify</span>
          </div>
        </div>

        {/* Main Nav */}
        <nav className="px-3 space-y-1">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-4 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group ${
                  isActive
                    ? 'bg-primary/15 text-primary border-l-[3px] border-primary pl-[calc(0.75rem-3px)]'
                    : 'text-sidebar-foreground hover:text-foreground hover:bg-sidebar-accent'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-primary' : ''}`} />
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mx-3 my-4 border-t border-sidebar-border" />

        {/* Secondary Nav */}
        <nav className="px-3 space-y-1">
          {secondaryItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-4 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-primary/15 text-primary border-l-[3px] border-primary pl-[calc(0.75rem-3px)]'
                    : 'text-sidebar-foreground hover:text-foreground hover:bg-sidebar-accent'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-primary' : ''}`} />
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mx-3 my-4 border-t border-sidebar-border" />

        {/* Playlists */}
        <div className="px-3 flex-1 overflow-y-auto">
          <div className="flex items-center justify-between px-3 mb-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Playlists</span>
            <button className="w-5 h-5 rounded-full bg-muted flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors">
              <Plus className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-0.5">
            {userPlaylists.map(pl => (
              <NavLink
                key={pl.id}
                to={`/playlist/${pl.id}`}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all ${
                    isActive ? 'text-foreground bg-muted' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`
                }
              >
                <div
                  className="w-7 h-7 rounded shrink-0"
                  style={{ background: `linear-gradient(135deg, ${pl.color}, ${pl.color}88)` }}
                />
                <span className="truncate">{pl.name}</span>
              </NavLink>
            ))}
          </div>
        </div>

        {/* User Profile Footer */}
        <div className="p-3 border-t border-sidebar-border">
          <NavLink
            to="/profile"
            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-sidebar-accent transition-colors group"
          >
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold shrink-0">A</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">Alex Beats</p>
              <p className="text-xs text-muted-foreground truncate">Free Plan</p>
            </div>
          </NavLink>
          <NavLink
            to="/admin"
            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-sidebar-accent transition-colors text-muted-foreground hover:text-foreground mt-1"
          >
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            <span className="text-xs">Admin Dashboard</span>
          </NavLink>
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Bar */}
        <header className="flex items-center justify-between px-8 py-4 shrink-0 bg-background/80 backdrop-blur-sm border-b border-border/50 z-10">
          <div className="flex gap-2">
            <button className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors text-lg font-bold">‹</button>
            <button className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors text-lg font-bold">›</button>
          </div>
          <div className="flex items-center gap-3">
            <NavLink to="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-4 py-1.5 rounded-full hover:bg-muted">Log in</NavLink>
            <NavLink to="/register" className="text-sm font-bold bg-primary text-primary-foreground px-5 py-1.5 rounded-full hover:bg-primary/90 transition-all hover:scale-105 active:scale-95">Sign up</NavLink>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>

        {/* Music Player */}
        {currentSong && <MusicPlayer />}
      </div>
    </div>
  );
}
