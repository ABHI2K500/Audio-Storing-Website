import { Play, Pause, Trash2 } from 'lucide-react';
import { Song } from '../lib/supabase';

interface SongListProps {
  songs: Song[];
  currentSong: Song | null;
  isPlaying: boolean;
  onPlay: (song: Song) => void;
  onDelete: (song: Song) => void;
}

export function SongList({ songs, currentSong, isPlaying, onPlay, onDelete }: SongListProps) {
  if (songs.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p className="text-lg">No songs uploaded yet</p>
        <p className="text-sm mt-2">Upload your first song to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {songs.map((song) => {
        const isCurrentSong = currentSong?.id === song.id;
        const isCurrentlyPlaying = isCurrentSong && isPlaying;

        return (
          <div
            key={song.id}
            className={`flex items-center gap-4 p-4 rounded-xl transition-all ${
              isCurrentSong
                ? 'bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30'
                : 'bg-gray-800/50 hover:bg-gray-800/70'
            }`}
          >
            <button
              onClick={() => onPlay(song)}
              className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-600 hover:to-teal-600 transition-all shadow-lg hover:shadow-xl"
            >
              {isCurrentlyPlaying ? <Pause size={20} fill="white" /> : <Play size={20} fill="white" />}
            </button>

            <div className="flex-1 min-w-0">
              <h3 className="text-white font-medium truncate">{song.title}</h3>
              <p className="text-gray-400 text-sm">
                {new Date(song.created_at).toLocaleDateString()}
              </p>
            </div>

            <button
              onClick={() => onDelete(song)}
              className="flex-shrink-0 p-2 text-gray-400 hover:text-red-400 transition-colors"
            >
              <Trash2 size={20} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
