import { useMemo } from 'react';
import { usePlayerStore } from './store';

export function Player() {
  const { status, nowPlayingTitle, error, play, pause } = usePlayerStore();

  const label = useMemo(() => {
    if (status === 'loading') return 'Generating...';
    if (status === 'playing') return 'Pause';
    return 'Play';
  }, [status]);

  const onClickMain = async () => {
    if (status === 'playing') {
      pause();
      return;
    }
    if (status !== 'loading') {
      await play();
    }
  };

  return (
    <div className="fixed right-5 top-5 z-[2147483647] w-[320px] rounded-xl border border-slate-200 bg-white/95 p-3 shadow-player backdrop-blur-sm">
      <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
        X Listen
      </div>
      <div className="truncate text-sm font-semibold text-slate-900">
        {nowPlayingTitle || 'No article loaded'}
      </div>
      {error ? <div className="mt-2 text-xs text-red-600">{error}</div> : null}
      <button
        type="button"
        className="mt-3 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-400"
        disabled={status === 'loading' || !nowPlayingTitle}
        onClick={() => {
          void onClickMain();
        }}
      >
        {label}
      </button>
    </div>
  );
}
