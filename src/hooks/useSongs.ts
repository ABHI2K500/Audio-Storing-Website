import { useState, useEffect } from 'react';
import { supabase, Song } from '../lib/supabase';

export function useSongs() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSongs();

    const channel = supabase
      .channel('songs-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'songs' }, () => {
        fetchSongs();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchSongs = async () => {
    const { data, error } = await supabase
      .from('songs')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching songs:', error);
    } else {
      setSongs(data || []);
    }
    setLoading(false);
  };

  const uploadSong = async (file: File) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('audio-files')
      .upload(filePath, file);

    if (uploadError) {
      throw uploadError;
    }

    const title = file.name.replace(/\.[^/.]+$/, '');

    const { error: dbError } = await supabase
      .from('songs')
      .insert([{ title, file_path: filePath }]);

    if (dbError) {
      throw dbError;
    }
  };

  const deleteSong = async (song: Song) => {
    await supabase.storage.from('audio-files').remove([song.file_path]);

    const { error } = await supabase
      .from('songs')
      .delete()
      .eq('id', song.id);

    if (error) {
      throw error;
    }
  };

  const getSongUrl = (filePath: string) => {
    const { data } = supabase.storage
      .from('audio-files')
      .getPublicUrl(filePath);
    return data.publicUrl;
  };

  return { songs, loading, uploadSong, deleteSong, getSongUrl };
}
