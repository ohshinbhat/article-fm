import type { ExtractedArticle } from '../shared/types';

function cleanText(input: string): string {
  return input.replace(/\s+/g, ' ').trim();
}

function deriveTitle(): string {
  const h1 = document.querySelector('article h1, main h1')?.textContent;
  if (h1) return cleanText(h1);

  const ogTitle = document
    .querySelector('meta[property="og:title"]')
    ?.getAttribute('content');
  if (ogTitle) return cleanText(ogTitle.replace(/\s*\/\s*(X|Twitter)\s*$/i, ''));

  return cleanText(document.title.replace(/\s*\/\s*(X|Twitter)\s*$/i, ''));
}

function deriveAuthor(): string {
  const userName = document
    .querySelector('article [data-testid="User-Name"] span')
    ?.textContent;
  if (userName) return cleanText(userName);

  const authorMeta = document
    .querySelector('meta[name="author"]')
    ?.getAttribute('content');
  if (authorMeta) return cleanText(authorMeta);

  const og = document
    .querySelector('meta[property="og:title"]')
    ?.getAttribute('content');
  if (og?.includes(' on ')) return cleanText(og.split(' on ')[0]);

  return 'Unknown author';
}

function deriveBody(): string {
  const articleTextBlocks = Array.from(
    document.querySelectorAll('article [data-testid="tweetText"], article p')
  )
    .map((el) => cleanText(el.textContent ?? ''))
    .filter(Boolean);

  if (articleTextBlocks.length > 0) {
    return cleanText(articleTextBlocks.join('\n\n'));
  }

  const fallbackParagraphs = Array.from(document.querySelectorAll('main p'))
    .map((el) => cleanText(el.textContent ?? ''))
    .filter((text) => text.length > 50);

  return cleanText(fallbackParagraphs.join('\n\n'));
}

export function extractArticle(): ExtractedArticle {
  return {
    title: deriveTitle(),
    author: deriveAuthor(),
    body: deriveBody(),
    url: window.location.href
  };
}

export function withMockFallback(article: ExtractedArticle): ExtractedArticle {
  const title = article.title || 'X article';
  const body = article.body
    ? article.body
    : `Mock article body for testing audio playback on ${article.url}.`;
  const author = article.author || 'Unknown author';

  return { ...article, title, author, body };
}
