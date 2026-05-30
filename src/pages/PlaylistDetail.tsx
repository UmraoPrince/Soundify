import { useParams } from 'react-router-dom';
import { Play, Shuffle, Heart, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { mockPlaylists, mockSongs, formatDuration } from '@/data';
import { usePlayer } from '@/hooks/usePlayer';
import SongCard from '@/components/SongCard';

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } };
const fadeUp = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } } };

export default function PlaylistDetail() {
  const { id } = useParams<{ id: string }>();
  const playlist = mockPlaylists.find(p => p.id === id);
  const { playPlaylist } = usePlayer();

  if (!playlist) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
        <p className="text-foreground font-semibold mb-2">Playlist not found</p>
        <p className="text-sm">This playlist may have been removed.</p>
      </div>
    );
  }

  const songs = mockSongs.filter(s => playlist.songs.includes(s.id));
  const totalDuration = songs.reduce((sum, s) => sum + s.duration, 0);
  const totalHrs = Math.floor(totalDuration / 3600);
  const totalMins = Math.floor((totalDuration % 3600) / 60);

  return (
    <div className="pb-12">
      {/* Hero */}
      <div className="relative px-8 pt-10 pb-8" style={{ background: `linear-gradient(180deg, ${playlist.color}30 0%, transparent 100%)` }}>
        <div className="flex items-end gap-6">
          <div className="w-44 h-44 rounded-xl shrink-0 overflow-hidden shadow-2xl relative"
            style={{ background: `linear-gradient(135deg, ${playlist.color}, ${playlist.color}55)` }}>
            <div className="grid grid-cols-2 gap-1.5 p-3 w-full h-full">
              {songs.slice(0, 4).map((s, i) => (
                <div key={i} className="rounded-md" style={{ background: `linear-gradient(135deg, ${s.color}cc, ${s.color2}88)` }} />
              ))}
            </div>
          </div>
          <div className="pb-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">Playlist</p>
            <h1 className="text-4xl font-bold text-foreground mb-2">{playlist.name}</h1>
            <p className="text-muted-foreground text-sm mb-2">{playlist.description}</p>
            <p className="text-muted-foreground text-sm">
              {songs.length} songs ·{' '}
              <span>{totalHrs > 0 ? `${totalHrs} hr ` : ''}{totalMins} min</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 mt-6">
          <button onClick={() => playPlaylist(songs)}
            className="w-14 h-14 rounded-full bg-primary flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl">
            <Play className="w-6 h-6 text-primary-foreground fill-current ml-0.5" />
          </button>
          <button className="p-3 text-muted-foreground hover:text-foreground transition-colors">
            <Shuffle className="w-5 h-5" />
          </button>
          <button className="p-3 text-muted-foreground hover:text-primary transition-colors">
            <Heart className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Songs Table */}
      <div className="px-8">
        <div className="bg-card rounded-xl overflow-hidden">
          <div className="grid grid-cols-[auto_1fr_auto_auto] items-center px-4 py-2.5 border-b border-border text-xs font-semibold uppercase tracking-widest text-muted-foreground gap-4">
            <span className="w-5 text-center">#</span>
            <span>Title</span>
            <span className="hidden lg:block">Album</span>
            <span className="flex items-center gap-1 w-12 justify-end"><Clock className="w-3.5 h-3.5" /></span>
          </div>
          <motion.div variants={stagger} initial="hidden" animate="visible">
            {songs.map((song, i) => (
              <motion.div key={song.id} variants={fadeUp} className="border-b border-border/20 last:border-0">
                <SongCard song={song} index={i + 1} showIndex compact />
              </motion.div>
            ))}
          </motion.div>
          {songs.length === 0 && (
            <div className="flex flex-col items-center py-12 text-muted-foreground">
              <p className="text-sm">This playlist is empty</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
