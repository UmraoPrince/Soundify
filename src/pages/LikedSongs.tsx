import { Heart, Play, Shuffle } from 'lucide-react';
import { motion } from 'framer-motion';
import { mockSongs } from '@/data';
import { usePlayer } from '@/hooks/usePlayer';
import SongCard from '@/components/SongCard';

export default function LikedSongs() {
  const { likedSongs, playPlaylist } = usePlayer();
  const likedList = mockSongs.filter(s => likedSongs.includes(s.id));

  return (
    <div className="pb-12">
      <div className="relative px-8 pt-10 pb-8 bg-gradient-to-b from-destructive/20 via-destructive/5 to-transparent">
        <div className="flex items-end gap-6">
          <div className="w-40 h-40 rounded-xl flex items-center justify-center shrink-0 shadow-2xl"
            style={{ background: 'linear-gradient(135deg, #1DB954, #7C3AED)' }}>
            <Heart className="w-16 h-16 text-white fill-white" />
          </div>
          <div className="pb-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">Playlist</p>
            <h1 className="text-4xl font-bold text-foreground mb-2">Liked Songs</h1>
            <p className="text-muted-foreground text-sm">{likedList.length} songs</p>
          </div>
        </div>
        <div className="flex items-center gap-3 mt-6">
          <button onClick={() => playPlaylist(likedList)} disabled={likedList.length === 0}
            className="w-14 h-14 rounded-full bg-primary flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl disabled:opacity-50">
            <Play className="w-6 h-6 text-primary-foreground fill-current ml-0.5" />
          </button>
          <button className="p-3 text-muted-foreground hover:text-foreground transition-colors">
            <Shuffle className="w-5 h-5" />
          </button>
        </div>
      </div>
      <div className="px-8">
        {likedList.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <Heart className="w-12 h-12 text-muted-foreground mb-3" />
            <p className="text-foreground font-semibold text-lg mb-1">Songs you like will appear here</p>
            <p className="text-muted-foreground text-sm">Save songs by tapping the heart icon.</p>
          </div>
        ) : (
          <div className="bg-card rounded-xl overflow-hidden">
            {likedList.map((song, i) => (
              <div key={song.id} className="border-b border-border/20 last:border-0">
                <SongCard song={song} index={i + 1} showIndex compact />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
