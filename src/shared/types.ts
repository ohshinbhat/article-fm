export type ExtractedArticle = {
  title: string;
  author: string;
  body: string;
  url: string;
};

export type TtsRequestMessage = {
  type: 'GENERATE_TTS';
  payload: ExtractedArticle;
};

export type TtsResponse = {
  ok: true;
  audioUrl: string;
};

export type TtsErrorResponse = {
  ok: false;
  error: string;
};

export type TtsResponseMessage = TtsResponse | TtsErrorResponse;
