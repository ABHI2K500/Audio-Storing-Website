import { Music } from 'lucide-react';
import { useSongs } from './hooks/useSongs';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { UploadButton } from './components/UploadButton';
import { SongList } from './components/SongList';
import { Player } from './components/Player';

function App() {
  const { songs, loading, uploadSong, deleteSong, getSongUrl } = useSongs();
  const { currentSong, isPlaying, currentTime, duration, playSong, seek, formatTime } = useAudioPlayer();

  const handlePlay = (song: typeof songs[0]) => {
    const url = getSongUrl(song.file_path);
    playSong(song, url);
  };

  const handleDelete = async (song: typeof songs[0]) => {
    if (confirm(`Delete "${song.title}"?`)) {
      try {
        await deleteSong(song);
      } catch (error) {
        console.error('Delete failed:', error);
        alert('Failed to delete song');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-2xl mx-auto px-4 py-8 pb-32">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center">
              <Music size={24} className="text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white">My Music</h1>
          </div>
          <p className="text-gray-400">Your personal music player</p>
        </div>

        <div className="flex justify-center mb-8">
          <UploadButton onUpload={uploadSong} />
        </div>

        {loading ? (
          <div className="text-center py-16">
            <div className="inline-block w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <SongList
            songs={songs}
            currentSong={currentSong}
            isPlaying={isPlaying}
            onPlay={handlePlay}
            onDelete={handleDelete}
          />
        )}
      </div>

      <Player
        currentSong={currentSong}
        currentTime={currentTime}
        duration={duration}
        onSeek={seek}
        formatTime={formatTime}
      />
    </div>
  );
}

export default App;
