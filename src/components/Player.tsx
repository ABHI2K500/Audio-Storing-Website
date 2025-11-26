import { Song } from '../lib/supabase';

interface PlayerProps {
  currentSong: Song | null;
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
  formatTime: (seconds: number) => string;
}

export function Player({ currentSong, currentTime, duration, onSeek, formatTime }: PlayerProps) {
  if (!currentSong) {
    return null;
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    onSeek(newTime);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900 via-gray-900 to-transparent border-t border-gray-800 p-4 sm:p-6 backdrop-blur-lg">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-4">
          <h3 className="text-white font-semibold text-lg truncate px-4">{currentSong.title}</h3>
          <p className="text-gray-400 text-sm mt-1">Now Playing</p>
        </div>

        <div className="space-y-2">
          <div className="relative">
            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
            <input
              type="range"
              min="0"
              max={duration || 0}
              value={currentTime}
              onChange={handleSeek}
              className="absolute top-0 w-full h-2 opacity-0 cursor-pointer"
            />
          </div>

          <div className="flex justify-between text-xs text-gray-400 px-1">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
