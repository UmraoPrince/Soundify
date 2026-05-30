import { useState } from 'react';
import { Users, Music2, TrendingUp, Play, Trash2, Shield, BarChart3, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { mockSongs, mockUsers, mockPlaylists, formatPlays, genreColors } from '@/data';

const streamingData = [
  { month: 'Jan', streams: 820000 }, { month: 'Feb', streams: 940000 },
  { month: 'Mar', streams: 1100000 }, { month: 'Apr', streams: 1350000 },
  { month: 'May', streams: 1620000 }, { month: 'Jun', streams: 1480000 },
  { month: 'Jul', streams: 1750000 }, { month: 'Aug', streams: 2100000 },
  { month: 'Sep', streams: 1920000 }, { month: 'Oct', streams: 2300000 },
  { month: 'Nov', streams: 2800000 }, { month: 'Dec', streams: 3200000 },
];

const genreData = ['Pop','Hip-Hop','Rock','Electronic','R&B','Jazz'].map(g => ({
  genre: g,
  songs: mockSongs.filter(s => s.genre === g).length,
  streams: mockSongs.filter(s => s.genre === g).reduce((sum, s) => sum + s.plays, 0),
}));

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } } };

export default function Admin() {
  const [activeTab, setActiveTab] = useState<'overview' | 'songs' | 'users'>('overview');
  const [songs, setSongs] = useState(mockSongs);
  const totalStreams = mockSongs.reduce((sum, s) => sum + s.plays, 0);

  const stats = [
    { label: 'Total Users', value: mockUsers.length.toString(), icon: Users, color: 'from-primary/20 to-primary/5', iconColor: 'text-primary', change: '+12%' },
    { label: 'Total Songs', value: songs.length.toString(), icon: Music2, color: 'from-chart-2/20 to-chart-2/5', iconColor: 'text-chart-2', change: '+8%' },
    { label: 'Total Streams', value: formatPlays(totalStreams), icon: Play, color: 'from-chart-3/20 to-chart-3/5', iconColor: 'text-chart-3', change: '+23%' },
    { label: 'Playlists', value: mockPlaylists.length.toString(), icon: BarChart3, color: 'from-chart-4/20 to-chart-4/5', iconColor: 'text-chart-4', change: '+5%' },
  ];

  return (
    <div className="px-8 py-8 pb-12">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
          <Shield className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground text-sm">Platform analytics and management</p>
        </div>
        <div className="ml-auto flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-semibold text-primary">Live</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8">
        {(['overview', 'songs', 'users'] as const).map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-primary text-primary-foreground' : 'bg-card text-muted-foreground hover:text-foreground border border-border hover:bg-secondary'}`}>
            {tab === 'overview' ? '📊 Overview' : tab === 'songs' ? '🎵 Songs' : '👥 Users'}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-6">
          {/* Stat Cards */}
          <motion.div variants={fadeUp} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map(({ label, value, icon: Icon, color, iconColor, change }) => (
              <div key={label} className={`bg-gradient-to-br ${color} rounded-xl p-5 border border-border`}>
                <div className="flex items-center justify-between mb-3">
                  <div className={`${iconColor}`}><Icon className="w-5 h-5" /></div>
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{change}</span>
                </div>
                <p className="text-2xl font-bold text-foreground mb-0.5">{value}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            ))}
          </motion.div>

          {/* Streaming Chart */}
          <motion.div variants={fadeUp} className="bg-card rounded-xl p-6 border border-border">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-foreground font-semibold text-base">Monthly Streams</h3>
                <p className="text-muted-foreground text-xs mt-0.5">Total streams over 2026</p>
              </div>
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={streamingData}>
                  <defs>
                    <linearGradient id="streamGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tickFormatter={v => `${(v/1000000).toFixed(1)}M`} tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--foreground)', fontSize: '12px' }}
                    formatter={(v: number) => [formatPlays(v), 'Streams']}
                  />
                  <Area type="monotone" dataKey="streams" stroke="var(--primary)" strokeWidth={2} fill="url(#streamGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Genre Distribution */}
          <motion.div variants={fadeUp} className="bg-card rounded-xl p-6 border border-border">
            <h3 className="text-foreground font-semibold text-base mb-5">Streams by Genre</h3>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={genreData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="genre" tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tickFormatter={v => `${(v/1000000).toFixed(1)}M`} tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--foreground)', fontSize: '12px' }}
                    formatter={(v: number) => [formatPlays(v), 'Streams']}
                  />
                  <Bar dataKey="streams" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Top Songs */}
          <motion.div variants={fadeUp} className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              <h3 className="text-foreground font-semibold text-base">Top Performing Songs</h3>
              <span className="text-xs text-muted-foreground">by streams</span>
            </div>
            {[...mockSongs].sort((a,b) => b.plays - a.plays).slice(0,5).map((song, i) => (
              <div key={song.id} className="flex items-center gap-4 px-5 py-3 border-b border-border/30 last:border-0 hover:bg-muted/30 transition-colors">
                <span className="w-5 text-sm font-mono text-muted-foreground">{i+1}</span>
                <div className="w-9 h-9 rounded shrink-0" style={{ background: `linear-gradient(135deg, ${song.color}, ${song.color2})` }} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{song.title}</p>
                  <p className="text-xs text-muted-foreground">{song.artist}</p>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: `${genreColors[song.genre]}22`, color: genreColors[song.genre] }}>{song.genre}</span>
                <span className="text-sm font-semibold text-foreground font-mono w-16 text-right">{formatPlays(song.plays)}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      )}

      {activeTab === 'songs' && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <h3 className="text-foreground font-semibold text-base">All Songs ({songs.length})</h3>
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Click trash to remove a song</span>
            </div>
          </div>
          {songs.map((song, i) => (
            <div key={song.id} className="flex items-center gap-4 px-5 py-3 border-b border-border/30 last:border-0 hover:bg-muted/20 transition-colors group">
              <span className="w-5 text-sm font-mono text-muted-foreground">{i+1}</span>
              <div className="w-10 h-10 rounded shrink-0" style={{ background: `linear-gradient(135deg, ${song.color}, ${song.color2})` }} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{song.title}</p>
                <p className="text-xs text-muted-foreground">{song.artist} · {song.album}</p>
              </div>
              <span className="text-xs px-2 py-0.5 rounded-full font-medium hidden md:block" style={{ backgroundColor: `${genreColors[song.genre]}22`, color: genreColors[song.genre] }}>{song.genre}</span>
              <span className="text-xs text-muted-foreground font-mono hidden lg:block w-16 text-right">{formatPlays(song.plays)}</span>
              <span className="text-xs text-muted-foreground hidden md:block w-20 text-right">{song.createdAt}</span>
              <button
                onClick={() => setSongs(prev => prev.filter(s => s.id !== song.id))}
                className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-all hover:scale-110 p-1.5 rounded-lg hover:bg-destructive/10"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          {songs.length === 0 && (
            <div className="flex flex-col items-center py-16 text-muted-foreground">
              <Music2 className="w-10 h-10 mb-2" />
              <p className="text-sm">No songs on the platform</p>
            </div>
          )}
        </motion.div>
      )}

      {activeTab === 'users' && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="px-5 py-4 border-b border-border">
            <h3 className="text-foreground font-semibold text-base">All Users ({mockUsers.length})</h3>
          </div>
          {mockUsers.map((user, i) => (
            <div key={user.id} className="flex items-center gap-4 px-5 py-4 border-b border-border/30 last:border-0 hover:bg-muted/20 transition-colors">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-foreground font-bold shrink-0"
                style={{ background: `linear-gradient(135deg, ${user.profileColor}, ${user.profileColor}66)` }}>
                {user.username[0]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-foreground">{user.username}</p>
                  {user.role === 'admin' && <span className="text-xs px-2 py-0.5 rounded-full bg-primary/15 text-primary font-semibold">Admin</span>}
                </div>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
              <div className="hidden md:flex flex-col items-end">
                <p className="text-xs text-foreground font-semibold">{user.followers.toLocaleString()} followers</p>
                <p className="text-xs text-muted-foreground">Joined {user.createdAt}</p>
              </div>
              <div className="flex gap-2 opacity-0 hover:opacity-100 transition-opacity">
                <button className="px-3 py-1 text-xs border border-border rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">View</button>
                {user.role !== 'admin' && <button className="px-3 py-1 text-xs border border-destructive/50 rounded-full text-destructive hover:bg-destructive/10 transition-colors">Suspend</button>}
              </div>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
