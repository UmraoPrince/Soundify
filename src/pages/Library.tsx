import { useState } from 'react';
import { Plus, Grid, List, Heart, Music2, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { mockPlaylists, mockSongs } from '@/data';
import { usePlayer } from '@/hooks/usePlayer';
import SongCard from '@/components/SongCard';

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } };
const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } } };

export default function Library() {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [activeTab, setActiveTab] = useState<'playlists' | 'liked'>('playlists');
  const { likedSongs, playPlaylist, playSong } = usePlayer();

  const userPlaylists = mockPlaylists.filter(p => p.userId === 'u1');
  const likedSongsList = mockSongs.filter(s => likedSongs.includes(s.id));

  return (
    <div className="px-8 py-8 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-foreground">Your Library</h1>
        <div className="flex items-center gap-3">
          <div className="flex rounded-lg overflow-hidden border border-border">
            <button onClick={() => setView('grid')} className={`p-2 transition-colors ${view === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground bg-card'}`}><Grid className="w-4 h-4" /></button>
            <button onClick={() => setView('list')} className={`p-2 transition-colors ${view === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground bg-card'}`}><List className="w-4 h-4" /></button>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold hover:bg-primary/90 transition-all hover:scale-105 active:scale-95">
            <Plus className="w-4 h-4" />New Playlist
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {(['playlists', 'liked'] as const).map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-foreground text-background' : 'bg-card text-muted-foreground hover:text-foreground hover:bg-secondary'}`}>
            {tab === 'liked' ? '❤️ Liked Songs' : '📋 Playlists'}
          </button>
        ))}
      </div>

      {activeTab === 'playlists' ? (
        <>
          {/* Liked Songs Card */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            onClick={() => playPlaylist(likedSongsList)}
            className="flex items-center gap-4 bg-gradient-to-r from-primary/30 to-primary/5 rounded-xl p-4 mb-4 cursor-pointer group border border-primary/20"
          >
            <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center shrink-0">
              <Heart className="w-7 h-7 text-primary-foreground fill-primary-foreground" />
            </div>
            <div className="flex-1">
              <p className="font-bold text-foreground text-lg">Liked Songs</p>
              <p className="text-muted-foreground text-sm">{likedSongsList.length} songs</p>
            </div>
            <button className="w-12 h-12 rounded-full bg-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg">
              <Play className="w-5 h-5 text-primary-foreground fill-current ml-0.5" />
            </button>
          </motion.div>

          {view === 'grid' ? (
            <motion.div variants={stagger} initial="hidden" animate="visible"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {userPlaylists.map(pl => {
                const songs = mockSongs.filter(s => pl.songs.includes(s.id));
                return (
                  <motion.div key={pl.id} variants={fadeUp}>
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => playPlaylist(songs)}
                      className="bg-card rounded-xl p-4 cursor-pointer group relative overflow-hidden"
                      style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
                    >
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
                      <p className="text-xs text-muted-foreground truncate mt-0.5">{pl.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">{songs.length} songs</p>
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <div className="space-y-2">
              {userPlaylists.map(pl => {
                const songs = mockSongs.filter(s => pl.songs.includes(s.id));
                return (
                  <motion.div key={pl.id} whileHover={{ x: 4 }}
                    onClick={() => playPlaylist(songs)}
                    className="flex items-center gap-4 p-3 rounded-xl bg-card cursor-pointer group hover:bg-secondary transition-all">
                    <div className="w-14 h-14 rounded-lg shrink-0 relative overflow-hidden"
                      style={{ background: `linear-gradient(135deg, ${pl.color}, ${pl.color}55)` }}>
                      <div className="grid grid-cols-2 gap-0.5 p-1 w-full h-full">
                        {songs.slice(0,4).map((s, i) => (
                          <div key={i} className="rounded-sm" style={{ background: `linear-gradient(135deg, ${s.color}aa, ${s.color2}66)` }} />
                        ))}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-foreground truncate">{pl.name}</p>
                      <p className="text-xs text-muted-foreground">{songs.length} songs · {pl.description}</p>
                    </div>
                    <button className="w-10 h-10 rounded-full bg-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                      <Play className="w-4 h-4 text-primary-foreground fill-current ml-0.5" />
                    </button>
                  </motion.div>
                );
              })}
            </div>
          )}
        </>
      ) : (
        /* Liked Songs Tab */
        <div>
          <div className="flex items-center gap-4 mb-6 p-5 rounded-xl bg-gradient-to-r from-primary/20 to-transparent border border-primary/20">
            <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center shrink-0">
              <Heart className="w-7 h-7 text-primary-foreground fill-primary-foreground" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-1">Playlist</p>
              <h2 className="text-2xl font-bold text-foreground">Liked Songs</h2>
              <p className="text-muted-foreground text-sm mt-1">{likedSongsList.length} songs</p>
            </div>
            <button onClick={() => playPlaylist(likedSongsList)}
              className="ml-auto w-14 h-14 rounded-full bg-primary flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg">
              <Play className="w-6 h-6 text-primary-foreground fill-current ml-0.5" />
            </button>
          </div>
          {likedSongsList.length === 0 ? (
            <div className="flex flex-col items-center py-16 text-center">
              <Music2 className="w-12 h-12 text-muted-foreground mb-3" />
              <p className="text-foreground font-semibold text-lg mb-1">Songs you like will appear here</p>
              <p className="text-muted-foreground text-sm">Save songs by tapping the heart icon.</p>
            </div>
          ) : (
            <div className="bg-card rounded-xl overflow-hidden">
              {likedSongsList.map((song, i) => (
                <div key={song.id} className="border-b border-border/20 last:border-0">
                  <SongCard song={song} index={i + 1} showIndex compact />
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
