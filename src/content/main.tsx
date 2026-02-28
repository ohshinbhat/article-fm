import React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Player } from '../player/Player';
import { extractArticle, withMockFallback } from './extractArticle';
import { usePlayerStore } from '../player/store';
import type { TtsRequestMessage, TtsResponseMessage } from '../shared/types';
import './styles.css';

const EXT_ROOT_ID = 'x-listen-player-root';
const BTN_ID = 'x-listen-button';
let reactRoot: Root | null = null;
let currentUrl = window.location.href;
let mountScheduled = false;

function isSupportedUrl(url: string): boolean {
  return /^https:\/\/(twitter\.com|x\.com)\//i.test(url);
}

function isArticleLikePage(url: string): boolean {
  return (
    /^https:\/\/(twitter\.com|x\.com)\/[^/]+\/status\/\d+/i.test(url) ||
    /^https:\/\/(twitter\.com|x\.com)\/i\/articles\//i.test(url)
  );
}

function findTitleAnchor(): HTMLElement | null {
  const selectors = ['article h1', 'main h1', '[data-testid="tweetText"]'];
  for (const selector of selectors) {
    const node = document.querySelector(selector) as HTMLElement | null;
    if (node) return node;
  }
  return null;
}

function ensurePlayerMounted(): void {
  let root = document.getElementById(EXT_ROOT_ID);
  if (!root) {
    root = document.createElement('div');
    root.id = EXT_ROOT_ID;
    document.body.appendChild(root);
  }

  if (!reactRoot) {
    reactRoot = createRoot(root);
    reactRoot.render(
      <React.StrictMode>
        <Player />
      </React.StrictMode>
    );
  }
}

function requestTts(): void {
  const article = withMockFallback(extractArticle());
  const { setLoading, setAudio, setError, play } = usePlayerStore.getState();

  setLoading(article.title);

  const message: TtsRequestMessage = {
    type: 'GENERATE_TTS',
    payload: article
  };

  chrome.runtime.sendMessage(message, (response: TtsResponseMessage) => {
    if (chrome.runtime.lastError) {
      setError(chrome.runtime.lastError.message ?? 'Runtime messaging failed.');
      return;
    }

    if (!response || !response.ok) {
      setError(response?.error ?? 'TTS request failed.');
      return;
    }

    setAudio(response.audioUrl, article.title);
    void play();
  });
}

function attachListenButton(): void {
  if (!isSupportedUrl(window.location.href)) return;
  if (!isArticleLikePage(window.location.href)) return;
  if (document.getElementById(BTN_ID)) return;

  const titleAnchor = findTitleAnchor();
  if (!titleAnchor || !titleAnchor.parentElement) return;

  const btn = document.createElement('button');
  btn.id = BTN_ID;
  btn.type = 'button';
  btn.textContent = '▶ Listen';
  btn.addEventListener('click', requestTts);

  titleAnchor.parentElement.appendChild(btn);
}

function refreshForRouteChange(): void {
  const button = document.getElementById(BTN_ID);
  if (button) button.remove();
  attachListenButton();
}

function scheduleAttach(): void {
  if (mountScheduled) return;
  mountScheduled = true;

  window.requestAnimationFrame(() => {
    mountScheduled = false;
    ensurePlayerMounted();
    attachListenButton();
  });
}

function startSpaObservers(): void {
  const observer = new MutationObserver(() => {
    if (window.location.href !== currentUrl) {
      currentUrl = window.location.href;
      refreshForRouteChange();
      return;
    }
    attachListenButton();
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });

  window.addEventListener('popstate', () => {
    if (window.location.href !== currentUrl) {
      currentUrl = window.location.href;
      refreshForRouteChange();
    }
  });

  const historyPush = history.pushState.bind(history);
  history.pushState = function (...args) {
    historyPush(...args);
    if (window.location.href !== currentUrl) {
      currentUrl = window.location.href;
      refreshForRouteChange();
    }
  };

  const historyReplace = history.replaceState.bind(history);
  history.replaceState = function (...args) {
    historyReplace(...args);
    if (window.location.href !== currentUrl) {
      currentUrl = window.location.href;
      refreshForRouteChange();
    }
  };
}

scheduleAttach();
startSpaObservers();
