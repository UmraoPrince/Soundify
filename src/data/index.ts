
export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  genre: string;
  duration: string | number; // seconds or formatted string
  plays: number;
  liked: boolean;
  uploadedBy: string;
  createdAt: string;
  color: string; // gradient color for artwork
  color2: string;
  audio: string;
  image: string;
}


export interface Playlist {
  id: string;
  name: string;
  userId: string;
  songs: string[];
  description: string;
  color: string;
  createdAt: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: 'user' | 'admin';
  profileColor: string;
  followers: number;
  following: number;
  createdAt: string;
}

export const mockSongs: Song[] = [
  { id: 's1', title: 'Midnight Dreams', artist: 'Luna Ray', album: 'Neon City', genre: 'Pop', duration: 214, plays: 4820000, liked: true, uploadedBy: 'u1', createdAt: '2026-01-15', color: '#7C3AED', color2: '#C026D3', audio: '/songs/midnight-dreams.mp3', image: '/images/midnight-dreams.jpg' },
  { id: 's2', title: 'Neon Lights', artist: 'The Voltage', album: 'Electric Age', genre: 'Electronic', duration: 198, plays: 3100000, liked: false, uploadedBy: 'u2', createdAt: '2026-01-20', color: '#0891B2', color2: '#0D9488', audio: '/songs/neon-lights.mp3', image: '/images/neon-lights.jpg' },
  { id: 's3', title: 'Golden Hour', artist: 'Kai Rivers', album: 'Sunrise EP', genre: 'Pop', duration: 232, plays: 6700000, liked: true, uploadedBy: 'u1', createdAt: '2026-02-01', color: '#D97706', color2: '#EA580C', audio: '/songs/golden-hour.mp3', image: '/images/golden-hour.jpg' },
  { id: 's4', title: 'Street Hustle', artist: 'MC Blaze', album: 'City Blocks', genre: 'Hip-Hop', duration: 187, plays: 5200000, liked: false, uploadedBy: 'u3', createdAt: '2026-02-10', color: '#1D4ED8', color2: '#7C3AED', audio: '/songs/street-hustle.mp3', image: '/images/street-hustle.jpg' },
  { id: 's5', title: 'Ocean Drive', artist: 'Sol Waves', album: 'Coastal', genre: 'Pop', duration: 248, plays: 2900000, liked: true, uploadedBy: 'u2', createdAt: '2026-02-18', color: '#0369A1', color2: '#1D4ED8', audio: '/songs/ocean-drive.mp3', image: '/images/ocean-drive.jpg' },
  { id: 's6', title: 'Broken Strings', artist: 'Nova Band', album: 'Resonance', genre: 'Rock', duration: 275, plays: 1800000, liked: false, uploadedBy: 'u4', createdAt: '2026-02-25', color: '#DC2626', color2: '#9F1239', audio: '/songs/broken-strings.mp3', image: '/images/broken-strings.jpg' },
  { id: 's7', title: 'Lost In Bass', artist: 'DJ Phantom', album: 'Deep Frequencies', genre: 'Electronic', duration: 320, plays: 3400000, liked: true, uploadedBy: 'u5', createdAt: '2026-03-02', color: '#4F46E5', color2: '#0891B2', audio: '/songs/lost-in-bass.mp3', image: '/images/lost-in-bass.jpg' },
  { id: 's8', title: 'Velvet Sky', artist: 'Aria Stone', album: 'Midnight Bloom', genre: 'R&B', duration: 201, plays: 2100000, liked: false, uploadedBy: 'u2', createdAt: '2026-03-08', color: '#BE185D', color2: '#9D174D', audio: '/songs/velvet-sky.mp3', image: '/images/velvet-sky.jpg' },
  { id: 's9', title: 'Thunder Road', artist: 'Iron Wolves', album: 'Raw Power', genre: 'Rock', duration: 263, plays: 1500000, liked: true, uploadedBy: 'u4', createdAt: '2026-03-12', color: '#B45309', color2: '#92400E', audio: '/songs/thunder-road.mp3', image: '/images/thunder-road.jpg' },
  { id: 's10', title: 'Blue Lagoon', artist: 'Chill Factory', album: 'Lounge Vol.2', genre: 'Jazz', duration: 295, plays: 980000, liked: false, uploadedBy: 'u6', createdAt: '2026-03-15', color: '#0F766E', color2: '#0369A1', audio: '/songs/blue-lagoon.mp3', image: '/images/blue-lagoon.jpg' },
  { id: 's11', title: 'Fire & Ice', artist: 'Luna Ray', album: 'Neon City', genre: 'Pop', duration: 189, plays: 3800000, liked: true, uploadedBy: 'u1', createdAt: '2026-03-20', color: '#9333EA', color2: '#DB2777', audio: '/songs/fire-and-ice.mp3', image: '/images/fire-and-ice.jpg' },
  { id: 's12', title: 'Trap Nation', artist: 'MC Blaze', album: 'City Blocks', genre: 'Hip-Hop', duration: 212, plays: 4100000, liked: false, uploadedBy: 'u3', createdAt: '2026-03-25', color: '#1E3A8A', color2: '#312E81', audio: '/songs/trap-nation.mp3', image: '/images/trap-nation.jpg' },
  { id: 's13', title: 'Sunrise Melody', artist: 'Piano Keys', album: 'Classical Mornings', genre: 'Classical', duration: 340, plays: 750000, liked: false, uploadedBy: 'u7', createdAt: '2026-03-28', color: '#854D0E', color2: '#713F12', audio: '/songs/sunrise-melody.mp3', image: '/images/sunrise-melody.jpg' },
  { id: 's14', title: 'Digital Love', artist: 'The Voltage', album: 'Electric Age', genre: 'Electronic', duration: 224, plays: 2700000, liked: true, uploadedBy: 'u2', createdAt: '2026-04-01', color: '#0C4A6E', color2: '#164E63', audio: '/songs/digital-love.mp3', image: '/images/digital-love.jpg' },
  { id: 's15', title: 'Gravity Pull', artist: 'Kai Rivers', album: 'Sunrise EP', genre: 'Pop', duration: 218, plays: 5500000, liked: false, uploadedBy: 'u1', createdAt: '2026-04-05', color: '#065F46', color2: '#064E3B', audio: '/songs/gravity-pull.mp3', image: '/images/gravity-pull.jpg' },
  { id: 's16', title: 'Night Owl', artist: 'Aria Stone', album: 'Midnight Bloom', genre: 'R&B', duration: 237, plays: 1900000, liked: true, uploadedBy: 'u2', createdAt: '2026-04-10', color: '#581C87', color2: '#4A044E', audio: '/songs/night-owl.mp3', image: '/images/night-owl.jpg' },
  { id: 's17', title: 'Rebel Yell', artist: 'Iron Wolves', album: 'Raw Power', genre: 'Rock', duration: 251, plays: 1200000, liked: false, uploadedBy: 'u4', createdAt: '2026-04-12', color: '#7F1D1D', color2: '#78350F', audio: '/songs/rebel-yell.mp3', image: '/images/rebel-yell.jpg' },
  { id: 's18', title: 'Smooth Jazz', artist: 'Chill Factory', album: 'Lounge Vol.2', genre: 'Jazz', duration: 310, plays: 680000, liked: true, uploadedBy: 'u6', createdAt: '2026-04-15', color: '#134E4A', color2: '#14532D', audio: '/songs/smooth-jazz.mp3', image: '/images/smooth-jazz.jpg' },
  { id: 's19', title: 'Planet B', artist: 'DJ Phantom', album: 'Deep Frequencies', genre: 'Electronic', duration: 285, plays: 2300000, liked: false, uploadedBy: 'u5', createdAt: '2026-04-20', color: '#312E81', color2: '#1E1B4B', audio: '/songs/planet-b.mp3', image: '/images/planet-b.jpg' },
  { id: 's20', title: 'Summer Rain', artist: 'Sol Waves', album: 'Coastal', genre: 'Pop', duration: 194, plays: 3600000, liked: true, uploadedBy: 'u2', createdAt: '2026-04-25', color: '#155E75', color2: '#164E63', audio: '/songs/summer-rain.mp3', image: '/images/summer-rain.jpg' },
  { 
    id: 's21',
    title: 'Sitare',
    artist: 'Arijit Singh',
    album: 'Soulful Nights',
    genre: 'Pop',
    duration: '4:05',
    plays: 8900000,
    liked: true,
    uploadedBy: 'u1',
    createdAt: '2026-05-01',
    color: '#F59E0B',
    color2: '#EF4444',
    audio: '/songs/sitare.mp3',
    image: '/images/sitare.jpg'
  },

  { 
    id: 's22',
    title: 'Kesariya',
    artist: 'Arijit Singh',
    album: 'Brahmastra',
    genre: 'Pop',
    duration: '4:28',
    plays: 25000000,
    liked: true,
    uploadedBy: 'u1',
    createdAt: '2026-05-02',
    color: '#FB923C',
    color2: '#EA580C',
    audio: '/songs/kesariya.mp3',
    image: '/images/kesariya.jpg'
  },

  { 
    id: 's23',
    title: 'Tum Hi Ho',
    artist: 'Arijit Singh',
    album: 'Aashiqui 2',
    genre: 'Pop',
    duration: '4:22',
    plays: 40000000,
    liked: true,
    uploadedBy: 'u1',
    createdAt: '2026-05-03',
    color: '#9333EA',
    color2: '#7C3AED',
    audio: '/songs/tum-hi-ho.mp3',
    image: '/images/tum-hi-ho.jpg'
  },

  { 
    id: 's24',
    title: 'Channa Mereya',
    artist: 'Arijit Singh',
    album: 'Ae Dil Hai Mushkil',
    genre: 'Pop',
    duration: '4:49',
    plays: 32000000,
    liked: false,
    uploadedBy: 'u1',
    createdAt: '2026-05-04',
    color: '#DC2626',
    color2: '#7F1D1D',
    audio: '/songs/channa-mereya.mp3',
    image: '/images/channa-mereya.jpg'
  },

  { 
    id: 's25',
    title: 'Raabta',
    artist: 'Arijit Singh',
    album: 'Agent Vinod',
    genre: 'Pop',
    duration: '4:11',
    plays: 18000000,
    liked: true,
    uploadedBy: 'u1',
    createdAt: '2026-05-05',
    color: '#2563EB',
    color2: '#1D4ED8',
    audio: '/songs/raabta.mp3',
    image: '/images/raabta.jpg'
  }

];

export const mockPlaylists: Playlist[] = [
  { id: 'p1', name: 'Today\'s Top Hits', userId: 'spotify', songs: ['s1','s3','s5','s11','s15','s20'], description: 'Hottest tracks right now', color: '#E11D48', createdAt: '2026-01-01' },
  { id: 'p2', name: 'Electronic Vibes', userId: 'spotify', songs: ['s2','s7','s14','s19'], description: 'Best electronic beats', color: '#0891B2', createdAt: '2026-01-05' },
  { id: 'p3', name: 'Hip-Hop Essentials', userId: 'spotify', songs: ['s4','s12'], description: 'Classic and new hip-hop', color: '#7C3AED', createdAt: '2026-01-10' },
  { id: 'p4', name: 'Rock Classics', userId: 'spotify', songs: ['s6','s9','s17'], description: 'Timeless rock anthems', color: '#DC2626', createdAt: '2026-01-15' },
  { id: 'p5', name: 'Chill Jazz & R&B', userId: 'spotify', songs: ['s8','s10','s16','s18'], description: 'Smooth vibes to relax', color: '#059669', createdAt: '2026-01-20' },
  { id: 'p6', name: 'My Favorites', userId: 'u1', songs: ['s1','s3','s5','s7','s11','s16','s18','s20','s21','s22','s23'], description: 'Songs I love', color: '#1DB954', createdAt: '2026-02-01' },
  { id: 'p7', name: 'Morning Boost', userId: 'u1', songs: ['s3','s5','s13','s15'], description: 'Start your day right', color: '#F59E0B', createdAt: '2026-03-01' },
  { id: 'p8', name: 'Late Night', userId: 'u1', songs: ['s1','s8','s10','s16','s19'], description: 'For the night owls', color: '#6D28D9', createdAt: '2026-04-01' },
    {
    id: 'p9',
    name: 'Arijit Singh Hits',
    userId: 'spotify',
    songs: ['s21','s22','s23','s24','s25'],
    description: 'Best romantic hits by Arijit Singh',
    color: '#F97316',
    createdAt: '2026-05-06'
  }
];

export const mockUsers: User[] = [
  { id: 'u1', username: 'Alex Beats', email: 'alex@example.com', role: 'user', profileColor: '#7C3AED', followers: 1240, following: 89, createdAt: '2025-09-01' },
  { id: 'u2', username: 'SoundWave', email: 'sw@example.com', role: 'user', profileColor: '#0891B2', followers: 3400, following: 210, createdAt: '2025-07-15' },
  { id: 'u3', username: 'MC Blaze', email: 'blaze@example.com', role: 'user', profileColor: '#1D4ED8', followers: 18200, following: 55, createdAt: '2025-06-10' },
  { id: 'u4', username: 'Iron Wolves', email: 'iw@example.com', role: 'user', profileColor: '#DC2626', followers: 9800, following: 120, createdAt: '2025-05-20' },
  { id: 'u5', username: 'DJ Phantom', email: 'phantom@example.com', role: 'user', profileColor: '#4F46E5', followers: 25000, following: 80, createdAt: '2025-04-11' },
  { id: 'admin', username: 'Admin', email: 'admin@spotify.com', role: 'admin', profileColor: '#1DB954', followers: 0, following: 0, createdAt: '2025-01-01' },
];

export const genres = ['Pop', 'Hip-Hop', 'Rock', 'Electronic', 'Jazz', 'R&B', 'Classical', 'Country', 'Reggae', 'Latin'];

export const genreColors: Record<string, string> = {
  'Pop': '#E11D48',
  'Hip-Hop': '#7C3AED',
  'Rock': '#DC2626',
  'Electronic': '#0891B2',
  'Jazz': '#059669',
  'R&B': '#BE185D',
  'Classical': '#B45309',
  'Country': '#65A30D',
  'Reggae': '#16A34A',
  'Latin': '#EA580C',
};

export const formatDuration = (seconds: number | string): string => {
  if (typeof seconds === 'string') return seconds;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
};

export const parseDurationToSeconds = (duration: string | number): number => {
  if (typeof duration === 'number') return duration;
  if (!duration) return 0;
  const parts = duration.split(':');
  if (parts.length === 2) {
    return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
  }
  return parseFloat(duration) || 0;
};


export const formatPlays = (plays: number): string => {
  if (plays >= 1000000) return `${(plays / 1000000).toFixed(1)}M`;
  if (plays >= 1000) return `${(plays / 1000).toFixed(0)}K`;
  return plays.toString();
};
