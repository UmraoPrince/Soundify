import { motion } from 'framer-motion';
import { Play, TrendingUp, Clock, Sparkles } from 'lucide-react';
import { mockSongs, mockPlaylists, formatDuration, formatPlays } from '@/data';
import SongCard from '@/components/SongCard';
import { usePlayer } from '@/hooks/usePlayer';

const staggerContainer = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } } };

const greetingHour = new Date().getHours();
const greeting = greetingHour < 12 ? 'Good morning' : greetingHour < 17 ? 'Good afternoon' : 'Good evening';

export default function Home() {
  const { playPlaylist, playSong } = usePlayer();
  const featuredPlaylists = mockPlaylists.slice(0, 6);
  const trendingSongs = [...mockSongs].sort((a, b) => b.plays - a.plays).slice(0, 8);
  const recentSongs = mockSongs.slice(0, 6);

  return (
    <div className="pb-8">
      {/* Hero Gradient Header */}
      <div className="relative px-8 pt-10 pb-8 bg-gradient-to-b from-primary/20 via-primary/5 to-transparent">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-3xl font-bold text-foreground mb-1">{greeting} 👋</h1>
          <p className="text-muted-foreground text-sm">Discover today's hottest tracks and curated playlists.</p>
        </motion.div>
      </div>

      <div className="px-8 space-y-10">
        {/* Quick Picks */}
        <section>
          <div className="grid grid-cols-3 gap-3">
            {featuredPlaylists.slice(0, 6).map((pl) => {
              const songs = mockSongs.filter(s => pl.songs.includes(s.id));
              return (
                <motion.button
                  key={pl.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => playPlaylist(songs)}
                  className="flex items-center gap-3 bg-secondary hover:bg-secondary/80 rounded-lg overflow-hidden h-16 group transition-all text-left w-full"
                >
                  <div className="w-16 h-16 shrink-0 flex items-center justify-center"
                    style={{ background: `linear-gradient(135deg, ${pl.color}, ${pl.color}88)` }}>
                    <div className="w-6 h-6 rounded-full bg-black/20 flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-white/60" />
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-foreground flex-1 truncate pr-2">{pl.name}</span>
                  <div className="w-10 h-10 mr-2 rounded-full bg-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shrink-0 shadow-md">
                    <Play className="w-4 h-4 text-primary-foreground fill-current ml-0.5" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* Featured Playlists */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold text-foreground">Featured Playlists</h2>
            </div>
            <button className="text-sm text-muted-foreground hover:text-foreground font-semibold transition-colors">See all</button>
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
          >
            {mockPlaylists.slice(0, 5).map(pl => {
              const songs = mockSongs.filter(s => pl.songs.includes(s.id));
              return (
                <motion.div key={pl.id} variants={fadeUp}>
                  <motion.div
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => playPlaylist(songs)}
                    className="bg-card rounded-xl p-4 cursor-pointer group relative overflow-hidden"
                    style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
                  >
                    <div className="aspect-square rounded-lg mb-3 relative overflow-hidden flex items-center justify-center"
                      style={{ background: `linear-gradient(135deg, ${pl.color}, ${pl.color}60)` }}>
                      <div className="grid grid-cols-2 gap-1 p-2 w-full h-full">
                        {songs.slice(0, 4).map((s, i) => (
                          <div key={i} className="rounded"
                            style={{ background: `linear-gradient(135deg, ${s.color}aa, ${s.color2}88)` }} />
                        ))}
                      </div>
                      <motion.button
                        className="absolute bottom-2 right-2 w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Play className="w-4 h-4 text-primary-foreground fill-current ml-0.5" />
                      </motion.button>
                    </div>
                    <p className="font-semibold text-sm text-foreground truncate">{pl.name}</p>
                    <p className="text-xs text-muted-foreground truncate mt-0.5">{pl.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">{songs.length} songs</p>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </section>

        {/* Trending Now */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold text-foreground">Trending Now</h2>
            </div>
            <button className="text-sm text-muted-foreground hover:text-foreground font-semibold transition-colors">See all</button>
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {trendingSongs.map((song, i) => (
              <motion.div key={song.id} variants={fadeUp}>
                <SongCard song={song} />
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Recently Played */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold text-foreground">Recently Played</h2>
            </div>
            <button className="text-sm text-muted-foreground hover:text-foreground font-semibold transition-colors">See all</button>
          </div>
          <div className="bg-card rounded-xl overflow-hidden">
            <div className="grid grid-cols-[auto_1fr_1fr_auto_auto] gap-4 px-4 py-2 border-b border-border text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              <span className="w-5">#</span>
              <span>Title</span>
              <span className="hidden lg:block">Album</span>
              <span className="hidden lg:block">Plays</span>
              <span className="w-10 text-right">⏱</span>
            </div>
            <div className="divide-y divide-border/30">
              {recentSongs.map((song, i) => (
                <div key={song.id} className="grid grid-cols-[auto_1fr_1fr_auto_auto] gap-4 px-4 items-center">
                  <SongCard song={song} index={i + 1} showIndex compact />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* New Releases */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-foreground">New Releases</h2>
            <button className="text-sm text-muted-foreground hover:text-foreground font-semibold transition-colors">See all</button>
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4"
          >
            {[...mockSongs].sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0,6).map(song => (
              <motion.div key={song.id} variants={fadeUp}>
                <SongCard song={song} />
              </motion.div>
            ))}
          </motion.div>
        </section>
      </div>
    </div>
  );
}
