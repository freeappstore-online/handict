import { SMALL_MODELS, TRANSFORMERS_CACHE } from './model-worker';
import { onDevice, phone } from './on-device';
import { createState } from './state';

/** What translates: the browser's own translator, or a small or large model downloaded to this device. */
export type Translator = 'browser' | 'small' | 'model';

export const isChinese = (text: string) => /\p{Script=Han}/u.test(text);

// The browser's own translator (Chrome and Edge on computers): free, on this device, and the
// browser keeps its small language files. Not in TypeScript's DOM types yet.
type Language = 'en' | 'zh';
type BrowserTranslator = { translate(text: string, options?: { signal?: AbortSignal }): Promise<string> };
declare const Translator: {
  create(options: { sourceLanguage: Language; targetLanguage: Language }): Promise<BrowserTranslator>;
};

const supported = 'Translator' in globalThis;
/** Whether this browser has a translator of its own: Chrome and Edge on computers. */
export const browserSupported = supported;

/** `waiting`: the browser only starts its translator from a click or a key press. */
export const browserTranslator = createState<'unsupported' | 'waiting' | 'downloading' | 'ready' | 'failed'>(supported ? 'waiting' : 'unsupported');

const started: Partial<Record<Language, Promise<BrowserTranslator>>> = {};

function from(source: Language): Promise<BrowserTranslator> {
  if (started[source]) return started[source];
  // With the language files already there it starts in a moment; taking longer means a download.
  const slow = setTimeout(() => browserTranslator.set('downloading'), 1500);
  return (started[source] = Translator.create({ sourceLanguage: source, targetLanguage: source === 'en' ? 'zh' : 'en' })
    .catch((error: unknown) => { delete started[source]; throw error; })
    .finally(() => { clearTimeout(slow); if (browserTranslator.get() === 'downloading') browserTranslator.set('waiting'); }));
}

/**
 * Starts both directions. Each first start uses up one click or key press, so this runs on every
 * one until both are going.
 */
export function startBrowserTranslator(): void {
  if (!supported || browserTranslator.get() === 'ready') return;
  from('en').then(() => from('zh')).then(
    () => browserTranslator.set('ready'),
    // Waiting for a tap is expected; anything else (no language pack, a policy) will not get better.
    (error: unknown) => { if ((error as Error)?.name !== 'NotAllowedError') browserTranslator.set('failed'); },
  );
}

/** Opus-MT in both directions (`small.worker.ts`): the translator for phones. */
export const smallTranslator = onDevice<string, string>({
  name: 'small-translator',
  spawn: () => new Worker(new URL('./small.worker.ts', import.meta.url), { type: 'module' }),
  kept: Object.values(SMALL_MODELS).map(({ model }) => ({
    cache: TRANSFORMERS_CACHE,
    complete: (url: string) => url.includes(model) && url.endsWith('decoder_model_merged_quantized.onnx'),
    ours: (url: string) => url.includes(model),
  })),
});

/** Tencent Hy-MT3 1.8B, which runs on this device's graphics chip (`local.worker.ts`). */
export const modelTranslator = onDevice<string, string>({
  name: 'translator',
  spawn: () => new Worker(new URL('./local.worker.ts', import.meta.url), { type: 'module' }),
  kept: [{ cache: TRANSFORMERS_CACHE, complete: (url) => url.includes('Hy-MT3-1.8B-ONNX') && url.endsWith('.onnx_data'), ours: (url) => url.includes('Hy-MT3-1.8B-ONNX') }],
  // At 1.1 GB it is more than a phone's browser can hold, and trying makes the page start again.
  unavailable: phone ? 'It is too big for a phone. It works in Chrome or Edge on a computer.' : undefined,
});

/** Chinese into English, anything else into Chinese. */
export async function translate(text: string, using: Translator, signal?: AbortSignal): Promise<string> {
  const source: Language = isChinese(text) ? 'zh' : 'en';
  if (using === 'browser') return (await from(source)).translate(text, { signal });
  if (using === 'small') return smallTranslator.run(text, { signal });
  const target = source === 'zh' ? '英语' : '中文';
  return modelTranslator.run(`将以下文本翻译为${target}，注意只需要输出翻译后的结果，不要额外解释：\n\n${text}`, { signal });
}
