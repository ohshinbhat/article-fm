import { create } from 'zustand';

type PlayerStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

type PlayerState = {
  status: PlayerStatus;
  audioUrl: string | null;
  nowPlayingTitle: string;
  error: string | null;
  setLoading: (title: string) => void;
  setAudio: (audioUrl: string, title: string) => void;
  setError: (error: string) => void;
  play: () => Promise<void>;
  pause: () => void;
};

const audio = new Audio();
audio.preload = 'auto';

export const usePlayerStore = create<PlayerState>((set) => ({
  status: 'idle',
  audioUrl: null,
  nowPlayingTitle: '',
  error: null,
  setLoading: (title) => {
    set({ status: 'loading', nowPlayingTitle: title, error: null });
  },
  setAudio: (audioUrl, title) => {
    audio.src = audioUrl;
    set({ audioUrl, nowPlayingTitle: title, status: 'paused', error: null });
  },
  setError: (error) => {
    set({ status: 'error', error });
  },
  play: async () => {
    try {
      await audio.play();
      set({ status: 'playing', error: null });
    } catch {
      set({ status: 'error', error: 'Audio playback failed.' });
    }
  },
  pause: () => {
    audio.pause();
    set({ status: 'paused' });
  }
}));

audio.addEventListener('ended', () => {
  usePlayerStore.setState({ status: 'paused' });
});
