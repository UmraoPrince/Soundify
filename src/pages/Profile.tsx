import { useState } from 'react';
import { Settings, Music2, Heart, Play, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { mockSongs, mockPlaylists, mockUsers, formatPlays } from '@/data';
import SongCard from '@/components/SongCard';
import { usePlayer } from '@/hooks/usePlayer';

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } } };

export default function Profile() {
  const user = mockUsers[0];
  const [tab, setTab] = useState<'songs' | 'playlists' | 'liked'>('songs');
  const { likedSongs, playPlaylist } = usePlayer();
  const uploadedSongs = mockSongs.filter(s => s.uploadedBy === user.id);
  const userPlaylists = mockPlaylists.filter(p => p.userId === user.id);
  const likedSongsList = mockSongs.filter(s => likedSongs.includes(s.id));
  const totalPlays = uploadedSongs.reduce((sum, s) => sum + s.plays, 0);

  return (
    <div className="pb-12">
      {/* Profile Hero */}
      <div className="relative px-8 pt-10 pb-8 bg-gradient-to-b from-primary/25 via-primary/8 to-transparent">
        <div className="flex items-end gap-6">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="w-36 h-36 rounded-full flex items-center justify-center text-5xl font-bold shadow-2xl shrink-0"
            style={{ background: `linear-gradient(135deg, ${user.profileColor}, ${user.profileColor}66)` }}
          >
            {user.username[0]}
          </motion.div>
          <div className="pb-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">Profile</p>
            <h1 className="text-4xl font-bold text-foreground mb-3">{user.username}</h1>
            <div className="flex items-center gap-5 text-sm text-muted-foreground">
              <span><span className="text-foreground font-semibold">{formatPlays(totalPlays)}</span> plays</span>
              <span><span className="text-foreground font-semibold">{user.followers.toLocaleString()}</span> followers</span>
              <span><span className="text-foreground font-semibold">{user.following}</span> following</span>
              <span><span className="text-foreground font-semibold">{uploadedSongs.length}</span> songs</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-6">
          <button onClick={() => playPlaylist(uploadedSongs)}
            className="w-14 h-14 rounded-full bg-primary flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl">
            <Play className="w-6 h-6 text-primary-foreground fill-current ml-0.5" />
          </button>
          <button className="px-6 py-2 rounded-full border border-border text-sm font-semibold text-foreground hover:bg-secondary transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2">
            <Users className="w-4 h-4" />Follow
          </button>
          <button className="px-4 py-2 rounded-full border border-border text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-secondary transition-all flex items-center gap-2">
            <Settings className="w-4 h-4" />Edit Profile
          </button>
        </div>
      </div>

      <div className="px-8">
        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Songs', value: uploadedSongs.length, icon: Music2, color: 'text-primary' },
            { label: 'Total Plays', value: formatPlays(totalPlays), icon: Play, color: 'text-chart-2' },
            { label: 'Liked Songs', value: likedSongsList.length, icon: Heart, color: 'text-destructive' },
            { label: 'Playlists', value: userPlaylists.length, icon: Music2, color: 'text-chart-3' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-card rounded-xl p-4 border border-border">
              <div className={`${color} mb-2`}><Icon className="w-5 h-5" /></div>
              <p className="text-2xl font-bold text-foreground">{value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {(['songs', 'playlists', 'liked'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-1.5 rounded-full text-sm font-medium transition-all capitalize ${tab === t ? 'bg-foreground text-background' : 'bg-card text-muted-foreground hover:text-foreground hover:bg-secondary border border-border'}`}>
              {t === 'songs' ? `🎵 Songs (${uploadedSongs.length})` : t === 'playlists' ? `📋 Playlists (${userPlaylists.length})` : `❤️ Liked (${likedSongsList.length})`}
            </button>
          ))}
        </div>

        {tab === 'songs' && (
          uploadedSongs.length === 0 ? (
            <div className="flex flex-col items-center py-16 text-center">
              <Music2 className="w-12 h-12 text-muted-foreground mb-3" />
              <p className="text-foreground font-semibold text-lg mb-1">No uploads yet</p>
              <p className="text-muted-foreground text-sm mb-6">Share your music with the world.</p>
              <a href="/upload" className="px-6 py-2.5 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-all">Upload a Song</a>
            </div>
          ) : (
            <motion.div variants={stagger} initial="hidden" animate="visible"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {uploadedSongs.map(song => (
                <motion.div key={song.id} variants={fadeUp}><SongCard song={song} /></motion.div>
              ))}
            </motion.div>
          )
        )}

        {tab === 'playlists' && (
          <motion.div variants={stagger} initial="hidden" animate="visible"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {userPlaylists.map(pl => {
              const songs = mockSongs.filter(s => pl.songs.includes(s.id));
              return (
                <motion.div key={pl.id} variants={fadeUp}>
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    onClick={() => playPlaylist(songs)}
                    className="bg-card rounded-xl p-4 cursor-pointer group" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
                    <div className="aspect-square rounded-lg mb-3 relative overflow-hidden"
                      style={{ background: `linear-gradient(135deg, ${pl.color}, ${pl.color}55)` }}>
                      <div className="grid grid-cols-2 gap-1 p-2 w-full h-full">
                        {songs.slice(0,4).map((s, i) => (
                          <div key={i} className="rounded" style={{ background: `linear-gradient(135deg, ${s.color}aa, ${s.color2}66)` }} />
                        ))}
                      </div>
                      <button className="absolute bottom-2 right-2 w-10 h-10 bg-primary rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-md">
                        <Play className="w-4 h-4 text-primary-foreground fill-current ml-0.5" />
                      </button>
                    </div>
                    <p className="font-semibold text-sm text-foreground truncate">{pl.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{songs.length} songs</p>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {tab === 'liked' && (
          likedSongsList.length === 0 ? (
            <div className="flex flex-col items-center py-16 text-center">
              <Heart className="w-12 h-12 text-muted-foreground mb-3" />
              <p className="text-foreground font-semibold text-lg mb-1">No liked songs</p>
              <p className="text-muted-foreground text-sm">Songs you like will appear here.</p>
            </div>
          ) : (
            <motion.div variants={stagger} initial="hidden" animate="visible"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {likedSongsList.map(song => (
                <motion.div key={song.id} variants={fadeUp}><SongCard song={song} /></motion.div>
              ))}
            </motion.div>
          )
        )}
      </div>
    </div>
  );
}
