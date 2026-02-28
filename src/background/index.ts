import type { TtsRequestMessage, TtsResponseMessage } from '../shared/types';

const MOCK_AUDIO_URLS = [
  'https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3',
  'https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg'
];

chrome.runtime.onMessage.addListener(
  (
    message: TtsRequestMessage,
    _sender,
    sendResponse: (response: TtsResponseMessage) => void
  ) => {
    if (message?.type !== 'GENERATE_TTS') {
      return;
    }

    // Mocking /api/tts call with predictable latency and deterministic URL selection.
    setTimeout(() => {
      const seed = message.payload.title.length + message.payload.body.length;
      const audioUrl = MOCK_AUDIO_URLS[seed % MOCK_AUDIO_URLS.length];
      sendResponse({ ok: true, audioUrl });
    }, 700);

    return true;
  }
);
