import { useState } from 'react';
import { Search as SearchIcon, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { mockSongs, genres, genreColors, formatDuration } from '@/data';
import SongCard from '@/components/SongCard';

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } };
const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } } };

export default function Search() {
  const [query, setQuery] = useState('');

  const results = query.trim().length > 0
    ? mockSongs.filter(s =>
        s.title.toLowerCase().includes(query.toLowerCase()) ||
        s.artist.toLowerCase().includes(query.toLowerCase()) ||
        s.album.toLowerCase().includes(query.toLowerCase()) ||
        s.genre.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="px-8 py-8 pb-12">
      {/* Search Input */}
      <div className="max-w-xl mb-10">
        <h1 className="text-3xl font-bold text-foreground mb-6">Search</h1>
        <div className="relative">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="What do you want to listen to?"
            className="w-full bg-card text-foreground placeholder:text-muted-foreground rounded-full pl-12 pr-12 py-3.5 text-sm font-medium border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
          />
          <AnimatePresence>
            {query && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {query.trim() ? (
          /* Search Results */
          <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <h2 className="text-xl font-bold text-foreground mb-4">
              {results.length > 0 ? `${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"` : `No results for "${query}"`}
            </h2>
            {results.length > 0 ? (
              <div className="bg-card rounded-xl overflow-hidden">
                <div className="grid grid-cols-[auto_1fr_auto_auto_auto] items-center px-4 py-2 border-b border-border text-xs font-semibold uppercase tracking-widest text-muted-foreground gap-4">
                  <span className="w-5 text-center">#</span>
                  <span>Title</span>
                  <span className="hidden lg:block w-24">Genre</span>
                  <span className="hidden lg:block w-16 text-right">Plays</span>
                  <span className="w-10 text-right">Time</span>
                </div>
                {results.map((song, i) => (
                  <div key={song.id} className="grid grid-cols-[auto_1fr_auto_auto_auto] items-center px-4 gap-4 border-b border-border/20 last:border-0 hover:bg-muted/30 transition-colors group">
                    <SongCard song={song} index={i + 1} showIndex compact />
                    <span className="hidden lg:block text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: `${genreColors[song.genre]}22`, color: genreColors[song.genre] }}>{song.genre}</span>
                    <span className="hidden lg:block text-xs text-muted-foreground font-mono w-16 text-right">{(song.plays / 1000000).toFixed(1)}M</span>
                    <span className="text-xs text-muted-foreground font-mono w-10 text-right">{formatDuration(song.duration)}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center py-16 text-center">
                <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
                  <SearchIcon className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-foreground font-semibold text-lg mb-2">No results found</p>
                <p className="text-muted-foreground text-sm">Try searching for a song, artist, album, or genre</p>
              </div>
            )}
          </motion.div>
        ) : (
          /* Genre Browse */
          <motion.div key="browse" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <h2 className="text-xl font-bold text-foreground mb-5">Browse by Genre</h2>
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-10"
            >
              {genres.map(genre => (
                <motion.div
                  key={genre}
                  variants={fadeUp}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setQuery(genre)}
                  className="relative overflow-hidden rounded-xl h-24 cursor-pointer"
                  style={{ background: `linear-gradient(135deg, ${genreColors[genre]}, ${genreColors[genre]}88)` }}
                >
                  <div className="absolute inset-0 p-4 flex flex-col justify-between">
                    <span className="text-white font-bold text-lg leading-tight">{genre}</span>
                    <span className="text-white/60 text-xs">{mockSongs.filter(s => s.genre === genre).length} tracks</span>
                  </div>
                  <div className="absolute -bottom-3 -right-3 w-16 h-16 rounded-xl rotate-[20deg] bg-black/10" />
                  <div className="absolute -bottom-5 -right-5 w-20 h-20 rounded-xl rotate-[15deg] bg-black/10" />
                </motion.div>
              ))}
            </motion.div>

            <h2 className="text-xl font-bold text-foreground mb-5">All Songs</h2>
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
            >
              {mockSongs.map(song => (
                <motion.div key={song.id} variants={fadeUp}>
                  <SongCard song={song} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
