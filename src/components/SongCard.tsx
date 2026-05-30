import { Play, Pause, Heart, MoreHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';
import { Song, formatDuration, formatPlays } from '@/data';
import { usePlayer } from '@/hooks/usePlayer';

interface SongCardProps {
  song: Song;
  index?: number;
  showIndex?: boolean;
  compact?: boolean;
}

export default function SongCard({ song, index, showIndex = false, compact = false }: SongCardProps) {
  const { currentSong, isPlaying, playSong, togglePlay, likedSongs, toggleLike } = usePlayer();
  const isActive = currentSong?.id === song.id;
  const isLiked = likedSongs.includes(song.id);

  const handlePlay = () => {
    if (isActive) { togglePlay(); } else { playSong(song); }
  };

  if (compact) {
    return (
      <motion.div
        whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
        className="flex items-center gap-4 px-4 py-2 rounded-lg group cursor-pointer"
        onClick={handlePlay}
      >
        {showIndex && (
          <div className="w-5 text-right shrink-0">
            {isActive && isPlaying
              ? <motion.div className="flex gap-0.5 items-end h-4" animate={{}}>
                  {[1,2,3].map(i => (
                    <motion.div key={i} className="w-0.5 bg-primary rounded-full"
                      animate={{ height: ['30%','100%','50%','30%'] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: i*0.1 }}
                    />
                  ))}
                </motion.div>
              : <span className={`text-sm font-mono ${isActive ? 'text-primary' : 'text-muted-foreground group-hover:opacity-0'}`}>{index}</span>
            }
          </div>
        )}
        <div className="w-10 h-10 rounded shrink-0 relative overflow-hidden bg-muted"
          style={{ background: `linear-gradient(135deg, ${song.color}, ${song.color2})` }}>
          {song.image && (
            <img src={song.image} alt={song.title} className="w-full h-full object-cover absolute inset-0" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
          )}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 transition-opacity z-10">
            {isActive && isPlaying ? <Pause className="w-4 h-4 text-white fill-white" /> : <Play className="w-4 h-4 text-white fill-white ml-0.5" />}
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium truncate ${isActive ? 'text-primary' : 'text-foreground'}`}>{song.title}</p>
          <p className="text-xs text-muted-foreground truncate">{song.artist}</p>
        </div>
        <span className="text-xs text-muted-foreground hidden group-hover:block shrink-0">{song.album}</span>
        <button onClick={(e) => { e.stopPropagation(); toggleLike(song.id); }}
          className={`shrink-0 opacity-0 group-hover:opacity-100 transition-all hover:scale-110 ${isLiked ? 'opacity-100 text-primary' : 'text-muted-foreground'}`}>
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
        </button>
        <span className="text-xs text-muted-foreground font-mono shrink-0 w-10 text-right">{formatDuration(song.duration)}</span>
        <button className="shrink-0 opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-foreground transition-all">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className="bg-card rounded-xl p-4 cursor-pointer group relative overflow-hidden"
      style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
      onClick={handlePlay}
    >
      {/* Artwork */}
      <div className="relative aspect-square rounded-lg overflow-hidden mb-4 bg-muted"
        style={{ background: `linear-gradient(135deg, ${song.color}, ${song.color2})` }}>
        {song.image && (
          <img src={song.image} alt={song.title} className="w-full h-full object-cover absolute inset-0" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
        )}
        <div className="absolute inset-0 flex items-center justify-center">
          {!song.image && (
            <div className="w-12 h-12 rounded-full bg-black/20 flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-white/40" />
            </div>
          )}
        </div>
        {isActive && isPlaying && (
          <div className="absolute bottom-2 left-2 right-2 flex items-end justify-center gap-0.5 h-4">
            {[1,2,3,4,5].map(i => (
              <motion.div key={i} className="w-1 bg-white/80 rounded-full"
                animate={{ height: ['20%','100%','40%','80%','20%'] }}
                transition={{ duration: 0.7, repeat: Infinity, delay: i*0.1 }} />
            ))}
          </div>
        )}
        <motion.button
          initial={{ opacity: 0, y: 8 }}
          whileHover={{ scale: 1.05 }}
          className="absolute bottom-3 right-3 w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-200"
          onClick={(e) => { e.stopPropagation(); handlePlay(); }}
        >
          {isActive && isPlaying ? <Pause className="w-4 h-4 text-primary-foreground fill-current" /> : <Play className="w-4 h-4 text-primary-foreground fill-current ml-0.5" />}
        </motion.button>
      </div>

      <p className={`font-semibold text-sm truncate mb-1 ${isActive ? 'text-primary' : 'text-foreground'}`}>{song.title}</p>
      <p className="text-xs text-muted-foreground truncate">{song.artist}</p>
      <div className="flex items-center justify-between mt-2">
        <span className="text-xs text-muted-foreground">{formatPlays(song.plays)} plays</span>
        <span className="text-xs text-muted-foreground font-mono">{formatDuration(song.duration)}</span>
      </div>

      <button onClick={(e) => { e.stopPropagation(); toggleLike(song.id); }}
        className={`absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all hover:scale-110 p-1.5 rounded-full bg-black/30 ${isLiked ? 'opacity-100 text-primary' : 'text-white'}`}>
        <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
      </button>
    </motion.div>
  );
}
