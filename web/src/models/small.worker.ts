import { pipeline, type TranslationPipeline } from '@huggingface/transformers';
import { serve, SMALL_MODELS } from './model-worker';

// Helsinki-NLP Opus-MT (CC BY 4.0): 8-bit, without a graphics chip, so on phones too.

let toChinese: TranslationPipeline;
let toEnglish: TranslationPipeline;

serve<string, string>({
  async load(onProgress) {
    // One after the other, so that a phone holds one download in memory at a time.
    const [first, second] = [SMALL_MODELS.toChinese, SMALL_MODELS.toEnglish].map(({ model, revision }, i) =>
      () => pipeline('translation', model, {
        revision,
        device: 'wasm',
        dtype: 'q8',
        progress_callback: (info) => { if (info.status === 'progress_total') onProgress(i * 50 + info.progress / 2); },
      }));
    toChinese = await first!();
    toEnglish = await second!();
  },
  async run(text) {
    const translate = /\p{Script=Han}/u.test(text) ? toEnglish : toChinese;
    const [output] = (await translate(text)) as { translation_text: string }[];
    return output!.translation_text.trim();
  },
});
