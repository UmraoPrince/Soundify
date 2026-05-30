import { create } from 'zustand';
import { Song, mockSongs } from '@/data';

interface PlayerState {
  currentSong: Song | null;
  queue: Song[];
  isPlaying: boolean;
  volume: number;
  progress: number; // 0-100
  isShuffle: boolean;
  isRepeat: boolean;
  isLiked: boolean;
  likedSongs: string[];

  playSong: (song: Song) => void;
  playPlaylist: (songs: Song[]) => void;
  togglePlay: () => void;
  nextSong: () => void;
  prevSong: () => void;
  setVolume: (v: number) => void;
  setProgress: (p: number) => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  toggleLike: (songId: string) => void;
  addSong: (song: Song) => void;
}

export const usePlayer = create<PlayerState>((set, get) => ({
  currentSong: mockSongs[0],
  queue: mockSongs,
  isPlaying: false,
  volume: 70,
  progress: 0,
  isShuffle: false,
  isRepeat: false,
  isLiked: false,
  likedSongs: mockSongs.filter(s => s.liked).map(s => s.id),

  playSong: (song) => {
    set({ currentSong: song, isPlaying: true, progress: 0 });
  },

  playPlaylist: (songs) => {
    if (songs.length === 0) return;
    set({ queue: songs, currentSong: songs[0], isPlaying: true, progress: 0 });
  },

  togglePlay: () => set(state => ({ isPlaying: !state.isPlaying })),

  nextSong: () => {
    const { queue, currentSong, isShuffle } = get();
    if (!currentSong || queue.length === 0) return;
    const idx = queue.findIndex(s => s.id === currentSong.id);
    let nextIdx: number;
    if (isShuffle) {
      nextIdx = Math.floor(Math.random() * queue.length);
    } else {
      nextIdx = (idx + 1) % queue.length;
    }
    set({ currentSong: queue[nextIdx], progress: 0, isPlaying: true });
  },

  prevSong: () => {
    const { queue, currentSong } = get();
    if (!currentSong || queue.length === 0) return;
    const idx = queue.findIndex(s => s.id === currentSong.id);
    const prevIdx = idx === 0 ? queue.length - 1 : idx - 1;
    set({ currentSong: queue[prevIdx], progress: 0, isPlaying: true });
  },

  setVolume: (v) => set({ volume: v }),
  setProgress: (p) => set({ progress: p }),
  toggleShuffle: () => set(state => ({ isShuffle: !state.isShuffle })),
  toggleRepeat: () => set(state => ({ isRepeat: !state.isRepeat })),

  toggleLike: (songId) => set(state => {
    const liked = state.likedSongs.includes(songId)
      ? state.likedSongs.filter(id => id !== songId)
      : [...state.likedSongs, songId];
    return { likedSongs: liked };
  }),

  addSong: (song) => {
    // Append to active playback queue
    set(state => ({
      queue: [...state.queue, song]
    }));
    // Append to mutable global mock database array
    mockSongs.push(song);
  },
}));
