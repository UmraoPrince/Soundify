import { useState } from 'react';
import { Upload as UploadIcon, Music, Image, CheckCircle, X, CloudUpload } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { genres } from '@/data';
import { usePlayer } from '@/hooks/usePlayer';
import { toast } from 'sonner';

export default function Upload() {
  const { addSong } = usePlayer();
  const [form, setForm] = useState({ title: '', artist: '', album: '', genre: 'Pop' });
  const [songFile, setSongFile] = useState<File | null>(null);
  const [thumbFile, setThumbFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.artist || !songFile) return;
    setUploading(true);

    try {
      // Create local temporary URLs in browser memory
      const audioUrl = URL.createObjectURL(songFile);
      const imageUrl = thumbFile ? URL.createObjectURL(thumbFile) : '';

      // Formulate unique ID
      const newId = 'uploaded-' + Date.now();

      // Formulate the song object
      const newSong = {
        id: newId,
        title: form.title,
        artist: form.artist,
        album: form.album || 'Single',
        genre: form.genre,
        duration: 0, // Player metadata loading handler will automatically resolve actual duration
        plays: 0,
        liked: false,
        uploadedBy: 'u1',
        createdAt: new Date().toISOString().split('T')[0],
        color: '#10B981', // Fallback color gradient
        color2: '#059669',
        audio: audioUrl,
        image: imageUrl
      };

      // Add to store queue and global mock array
      addSong(newSong);

      // Simulate a upload time delay
      await new Promise(r => setTimeout(r, 1200));

      setUploading(false);
      setSubmitted(true);
      toast.success(`Successfully uploaded "${form.title}"! It is now playable.`);
    } catch (err) {
      console.error("Upload failed:", err);
      toast.error("Failed to upload song.");
      setUploading(false);
    }
  };

  const reset = () => {
    setForm({ title: '', artist: '', album: '', genre: 'Pop' });
    setSongFile(null);
    setThumbFile(null);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="px-8 py-16 flex flex-col items-center justify-center min-h-[60vh]">
        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="flex flex-col items-center text-center max-w-sm">
          <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mb-6">
            <CheckCircle className="w-12 h-12 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Song Uploaded!</h2>
          <p className="text-muted-foreground mb-2"><span className="text-foreground font-semibold">"{form.title}"</span> by <span className="text-foreground font-semibold">{form.artist}</span></p>
          <p className="text-sm text-muted-foreground mb-8">Your song has been submitted for review and will be available on the platform shortly.</p>
          <button onClick={reset} className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-all hover:scale-105 active:scale-95">Upload Another</button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="px-8 py-8 pb-12 max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
            <CloudUpload className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Upload Music</h1>
            <p className="text-muted-foreground text-sm">Share your music with the world</p>
          </div>
        </div>

        <div className="mt-8 bg-card rounded-2xl p-6 border border-border" style={{ boxShadow: '0 4px 30px rgba(0,0,0,0.3)' }}>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Song Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1.5 block">Song Title *</label>
                <input
                  value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  placeholder="Enter song title"
                  required
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1.5 block">Artist Name *</label>
                <input
                  value={form.artist}
                  onChange={e => setForm(f => ({ ...f, artist: e.target.value }))}
                  placeholder="Your artist name"
                  required
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1.5 block">Album</label>
                <input
                  value={form.album}
                  onChange={e => setForm(f => ({ ...f, album: e.target.value }))}
                  placeholder="Album name (optional)"
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                />
              </div>
              <div className="col-span-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1.5 block">Genre</label>
                <select
                  value={form.genre}
                  onChange={e => setForm(f => ({ ...f, genre: e.target.value }))}
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all cursor-pointer"
                >
                  {genres.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
            </div>

            {/* Song File Drop Zone */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1.5 block">Audio File * (MP3, WAV)</label>
              <label
                onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={e => { e.preventDefault(); setIsDragging(false); const f = e.dataTransfer.files[0]; if (f) setSongFile(f); }}
                className={`flex flex-col items-center justify-center w-full h-32 rounded-xl border-2 border-dashed cursor-pointer transition-all ${isDragging ? 'border-primary bg-primary/10' : songFile ? 'border-primary/50 bg-primary/5' : 'border-border hover:border-primary/50 hover:bg-muted/50'}`}
              >
                <input type="file" accept=".mp3,.wav,audio/*" className="hidden" onChange={e => e.target.files && setSongFile(e.target.files[0])} />
                <AnimatePresence mode="wait">
                  {songFile ? (
                    <motion.div key="file" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex items-center gap-3">
                      <Music className="w-8 h-8 text-primary" />
                      <div>
                        <p className="text-sm font-semibold text-foreground">{songFile.name}</p>
                        <p className="text-xs text-muted-foreground">{(songFile.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                      <button type="button" onClick={e => { e.preventDefault(); setSongFile(null); }} className="ml-2 text-muted-foreground hover:text-destructive transition-colors"><X className="w-4 h-4" /></button>
                    </motion.div>
                  ) : (
                    <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-2 text-muted-foreground">
                      <UploadIcon className="w-8 h-8" />
                      <p className="text-sm font-medium">Drop your audio file here or <span className="text-primary">browse</span></p>
                      <p className="text-xs">Supports MP3, WAV up to 50MB</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </label>
            </div>

            {/* Thumbnail */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1.5 block">Song Thumbnail (JPG, PNG)</label>
              <label className={`flex flex-col items-center justify-center w-full h-24 rounded-xl border-2 border-dashed cursor-pointer transition-all ${thumbFile ? 'border-primary/50 bg-primary/5' : 'border-border hover:border-primary/50 hover:bg-muted/50'}`}>
                <input type="file" accept="image/*" className="hidden" onChange={e => e.target.files && setThumbFile(e.target.files[0])} />
                <AnimatePresence mode="wait">
                  {thumbFile ? (
                    <motion.div key="img" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex items-center gap-3">
                      <Image className="w-6 h-6 text-primary" />
                      <div>
                        <p className="text-sm font-semibold text-foreground">{thumbFile.name}</p>
                        <p className="text-xs text-muted-foreground">{(thumbFile.size / 1024).toFixed(0)} KB</p>
                      </div>
                      <button type="button" onClick={e => { e.preventDefault(); setThumbFile(null); }} className="ml-2 text-muted-foreground hover:text-destructive"><X className="w-4 h-4" /></button>
                    </motion.div>
                  ) : (
                    <motion.div key="empty2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 text-muted-foreground">
                      <Image className="w-6 h-6" />
                      <p className="text-sm">Upload cover art or <span className="text-primary">browse</span></p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </label>
            </div>

            <button
              type="submit"
              disabled={!form.title || !form.artist || !songFile || uploading}
              className="w-full py-3.5 bg-primary text-primary-foreground rounded-xl font-bold text-sm hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              {uploading ? (
                <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full" />Uploading…</>
              ) : (
                <><CloudUpload className="w-4 h-4" />Upload Song</>
              )}
            </button>
          </form>
        </div>

        {/* Tips */}
        <div className="mt-6 p-4 rounded-xl bg-muted/50 border border-border">
          <p className="text-sm font-semibold text-foreground mb-2">Upload Guidelines</p>
          <ul className="space-y-1 text-xs text-muted-foreground list-disc list-inside">
            <li>Audio files must be MP3 or WAV format (max 50 MB)</li>
            <li>Cover art should be square (min 500×500px, JPG or PNG)</li>
            <li>Ensure you own the rights to upload this content</li>
            <li>Songs are reviewed before going live (usually within 24 hours)</li>
          </ul>
        </div>
      </motion.div>
    </div>
  );
}
